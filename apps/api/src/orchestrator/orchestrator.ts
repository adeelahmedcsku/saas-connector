import { llmJson } from "./llm";
import { listShopifyProducts, upsertCanonical } from "../tools/shopify";

export async function orchestrateLLM(conn:{ platformId:string; settings:any }) {
  console.log("ORCHESTRATE", conn.platformId);
  // only Shopify for now
  if (conn.platformId !== "shopify") return;

  const tools = [
    {
      name: "shopify_list_products",
      parameters: {
        type: "object",
        properties: {
          after: { type: ["string","null"] },
          first: { type: "integer", minimum: 1, maximum: 250 },
          updatedAtMin: { type: ["string","null"] }
        },
        required: ["first"],
        additionalProperties: false
      }
    },
    {
      name: "upsert_canonical_products",
      parameters: {
        type: "object",
        properties: {
          items: { type: "array" },
          idempotencyKey: { type: "string" }
        },
        required: ["items","idempotencyKey"],
        additionalProperties: false
      }
    }
  ];

  let after: string | null = null;

  while (true) {
    // super explicit system prompt (no prose, one JSON object)
    const sys = {
      role: "system",
      content: [
        "You are a deterministic connector agent.",
        "Return ONLY a single JSON object of shape: {\"tool\": string, \"args\": object}.",
        "Allowed tools: \"shopify_list_products\", \"upsert_canonical_products\" ONLY.",
        "Never include explanations or extra keys. No markdown. No prose."
      ].join(" ")
    };

    // give a tiny example and the current state
    const dev = {
      role: "user",
      content: JSON.stringify({
        objective: "Fetch next page (size 200) of Shopify products and then upsert them.",
        state: { after },
        tool_catalog: tools,
        example_output: { tool: "shopify_list_products", args: { first: 200, after: after } }
      })
    };

    // 1st attempt
    let plan = await llmJson(process.env.OLLAMA_MODEL || "llama3.1:8b", [sys as any, dev as any]);

    // if missing, nudge once
    if (!plan?.tool) {
      const nudge = {
        role: "user",
        content: JSON.stringify({
          error: "Your last output was invalid.",
          rule: "Return only {\"tool\": string, \"args\": object}.",
          example_output: { tool: "shopify_list_products", args: { first: 200, after } }
        })
      };
      plan = await llmJson(process.env.OLLAMA_MODEL || "llama3.1:8b", [sys as any, dev as any, nudge as any]);
    }

    // deterministic fallback (don’t crash the job)
    if (!plan?.tool) {
      plan = { tool: "shopify_list_products", args: { first: 200, after } };
    }

    if (plan.tool === "shopify_list_products") {
      const page = await listShopifyProducts(conn.settings, { first: 200, after });
      const canon = page.items.map((p:any)=>({
        id:p.id, name:p.title, description:p.bodyHtml,
        images:(p.images?.edges||[]).map((e:any)=>e.node.url),
        variants:(p.variants?.edges||[]).map((e:any)=>({ sku:e.node.sku, price: e.node.price ? parseFloat(e.node.price) : null })),
        updatedAt:p.updatedAt
      }));
      await upsertCanonical({ items: canon, idempotencyKey: `prod:${after ?? "start"}` });
      if (!page.pageInfo?.hasNextPage) break;
      after = page.pageInfo.endCursor;
      continue;
    }

    if (plan.tool === "upsert_canonical_products") {
      // we already upsert immediately after listing; safe to ignore for now
      continue;
    }

    // anything else = invalid; fallback to list
    after = after ?? null;
  }
}
