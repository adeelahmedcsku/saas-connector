import axios from "axios";

function tryCoerceJson(text: string): any {
  // strip code fences if any
  const cleaned = text.trim().replace(/^```json\s*|\s*```$/g, "");
  try { return JSON.parse(cleaned); } catch {}
  // last resort: grab first {...} block
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start >= 0 && end > start) {
    const slice = cleaned.slice(start, end + 1);
    try { return JSON.parse(slice); } catch {}
  }
  return {};
}

export async function llmJson(
  model: string,
  messages: { role: "system" | "user" | "assistant"; content: string }[]
) {
  const res = await axios.post("http://localhost:11434/api/chat", {
    model,
    format: "json",       // force JSON-mode
    stream: false,        // ❗ ensure a single full response (no SSE stream)
    messages,
    options: { temperature: 0 }
  }, { timeout: 120000 });
  console.log("[LLM RESULT]", res);
  console.log("[LLM RAW]", res.data?.message?.content);
  const text = res.data?.message?.content ?? "";
  const obj = tryCoerceJson(text);
  return obj;
}
