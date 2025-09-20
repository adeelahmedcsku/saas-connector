import express, { Request as ExRequest, Response as ExResponse } from "express";
import cors from "cors";
import dotenv from "dotenv";
import crypto from "crypto";
import { orchestrateLLM } from "./orchestrator/orchestrator";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));   // use built-in JSON parser

// In-memory store for demo
type Connection = { id: string; platformId: string; name: string; settings: Record<string, string> };
const connections = new Map<string, Connection>();

// Create a connection (the UI calls this)
app.post("/api/connections", (req: ExRequest, res: ExResponse) => {
  const id = crypto.randomUUID();
  const { platformId, name, settings } = req.body as Connection;
  if (!platformId || !settings) return res.status(400).json({ error: "invalid_payload" });
  const conn: Connection = { id, platformId, name: name || `${platformId} connection`, settings };
  connections.set(id, conn);
  res.status(201).json(conn);
});

// List connections
app.get("/api/connections", (_req: ExRequest, res: ExResponse) => {
  res.json(Array.from(connections.values()));
});

// Start LLM-orchestrated sync for one connection
app.post("/api/sync/start", async (req: ExRequest, res: ExResponse) => {
  const { connectionId } = req.body as { connectionId: string };
  const c = connections.get(connectionId);
  if (!c) return res.status(404).json({ error: "connection_not_found" });

  // Only LLM path (no procedural branch here)
  orchestrateLLM(c).catch(console.error);
  res.json({ ok: true, started: true, mode: "llm" });
});

// Optional: sync all
app.post("/api/sync/all", async (_req: ExRequest, res: ExResponse) => {
  for (const c of connections.values()) orchestrateLLM(c).catch(console.error);
  res.json({ ok: true, started: connections.size, mode: "llm" });
});

app.listen(3001, () => console.log("API on http://localhost:3001"));
