import { getDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM company_info").all() as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  for (const row of rows) settings[row.key] = row.value;
  return NextResponse.json(settings);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  const stmt = db.prepare("UPDATE company_info SET value=?, updated_at=datetime('now') WHERE key=?");
  for (const [key, value] of Object.entries(body)) {
    stmt.run(value, key);
  }
  return NextResponse.json({ success: true });
}
