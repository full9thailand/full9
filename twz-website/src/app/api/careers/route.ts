import { getDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM job_positions ORDER BY id").all();
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  const result = db.prepare(
    "INSERT INTO job_positions (title, department, location, type, requirements, active) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(body.title, body.department, body.location, body.type, body.requirements, body.active ? 1 : 0);
  return NextResponse.json({ id: result.lastInsertRowid });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const db = getDb();
  db.prepare(
    "UPDATE job_positions SET title=?, department=?, location=?, type=?, requirements=?, active=?, updated_at=datetime('now') WHERE id=?"
  ).run(body.title, body.department, body.location, body.type, body.requirements, body.active ? 1 : 0, body.id);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  const db = getDb();
  db.prepare("DELETE FROM job_positions WHERE id=?").run(id);
  return NextResponse.json({ success: true });
}
