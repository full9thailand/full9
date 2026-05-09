import { getDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM timeline_events ORDER BY sort_order").all();
  return NextResponse.json(rows);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  const stmt = db.prepare("UPDATE timeline_events SET year=?, year_be=?, title=?, description=?, updated_at=datetime('now') WHERE id=?");
  for (const item of body) {
    stmt.run(item.year, item.year_be, item.title, item.description, item.id);
  }
  return NextResponse.json({ success: true });
}
