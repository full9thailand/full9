import { getDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM company_info").all() as { key: string; value: string }[];
  const data: Record<string, string> = {};
  for (const row of rows) data[row.key] = row.value;
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  const stmt = db.prepare("INSERT OR REPLACE INTO company_info (key, value, updated_at) VALUES (?, ?, datetime('now'))");
  for (const [key, value] of Object.entries(body)) {
    stmt.run(key, value);
  }
  return NextResponse.json({ success: true });
}
