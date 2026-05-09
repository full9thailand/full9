import { getDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM businesses WHERE active=1 ORDER BY sort_order").all();
  return NextResponse.json(rows);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  const stmt = db.prepare("UPDATE businesses SET title=?, description=?, updated_at=datetime('now') WHERE id=?");
  for (const biz of body) {
    stmt.run(biz.title, biz.description, biz.id);
  }
  return NextResponse.json({ success: true });
}
