import axios from "axios";

type Settings = { SHOPIFY_SHOP:string; SHOPIFY_TOKEN:string; SHOPIFY_API_VERSION:string };

export async function listShopifyProducts(settings:Settings, args:{first:number; after?:string|null; updatedAtMin?:string|null}) {
  const { SHOPIFY_SHOP, SHOPIFY_TOKEN, SHOPIFY_API_VERSION } = settings;
  const filter = args.updatedAtMin ? `, query: "updated_at:>=${args.updatedAtMin}"` : "";
  const query = `
    query($first:Int!, $after:String) {
      products(first:$first, after:$after${filter}) {
        edges { cursor node {
          id title bodyHtml updatedAt
          images(first:10){ edges{ node{ url } } }
          variants(first:50){ edges{ node{ id sku price } } }
        }}
        pageInfo { hasNextPage endCursor }
      }
    }`;

  const url = `https://${SHOPIFY_SHOP}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;
  console.log("SHOPIFY REQ", url, args);
  const res = await axios.post(url, { query, variables: { first: args.first, after: args.after || null } }, {
    headers: { "Content-Type":"application/json", "Accept": "application/graphql-response+json, application/json", "X-Shopify-Access-Token": SHOPIFY_TOKEN }
  });
  if (res.data.errors) throw new Error("GRAPHQL_ERROR");
  const data = res.data.data;
  const edges = data.products?.edges ?? [];
  return { items: edges.map((e:any)=>e.node), pageInfo: data.products?.pageInfo ?? { hasNextPage:false, endCursor:null } };
}

// stub: write to DB; demo returns OK
export async function upsertCanonical({ items, idempotencyKey }:{items:any[]; idempotencyKey:string}) {
  console.log("UPSERT", items);
  console.log("UPSERT", items.length, "items", "idem=", idempotencyKey);
  return { status:"OK", count: items.length };
}
