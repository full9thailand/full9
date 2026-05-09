import { getDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM investor_docs ORDER BY date DESC").all();
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  const result = db.prepare(
    "INSERT INTO investor_docs (title, date, type) VALUES (?, ?, ?)"
  ).run(body.title, body.date, body.type);
  return NextResponse.json({ id: result.lastInsertRowid });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  db.prepare(
    "UPDATE investor_docs SET title=?, date=?, type=?, updated_at=datetime('now') WHERE id=?"
  ).run(body.title, body.date, body.type, body.id);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  const db = getDb();
  db.prepare("DELETE FROM investor_docs WHERE id=?").run(id);
  return NextResponse.json({ success: true });
}
