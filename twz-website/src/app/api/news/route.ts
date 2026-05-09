import { getDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM news_items ORDER BY date DESC").all();
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  const result = db.prepare(
    "INSERT INTO news_items (title, date, category, excerpt) VALUES (?, ?, ?, ?)"
  ).run(body.title, body.date, body.category, body.excerpt);
  return NextResponse.json({ id: result.lastInsertRowid });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  db.prepare(
    "UPDATE news_items SET title=?, date=?, category=?, excerpt=?, updated_at=datetime('now') WHERE id=?"
  ).run(body.title, body.date, body.category, body.excerpt, body.id);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  const db = getDb();
  db.prepare("DELETE FROM news_items WHERE id=?").run(id);
  return NextResponse.json({ success: true });
}
