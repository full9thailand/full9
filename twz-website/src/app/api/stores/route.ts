import { getDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM stores ORDER BY id").all();
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  const result = db.prepare(
    "INSERT INTO stores (name, location, phone, type) VALUES (?, ?, ?, ?)"
  ).run(body.name, body.location, body.phone, body.type);
  return NextResponse.json({ id: result.lastInsertRowid });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  db.prepare(
    "UPDATE stores SET name=?, location=?, phone=?, type=?, updated_at=datetime('now') WHERE id=?"
  ).run(body.name, body.location, body.phone, body.type, body.id);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  const db = getDb();
  db.prepare("DELETE FROM stores WHERE id=?").run(id);
  return NextResponse.json({ success: true });
}
