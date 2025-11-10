import { NextResponse } from "next/server";

const BASE = "https://crudcrud.com/api/186eff0d13a64535be6081ad952941af";
const RESOURCE = `${BASE}/artigos`;

export async function GET() {
  const res = await fetch(RESOURCE, { cache: "no-store" });
  const data = await res.json();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();
  const res = await fetch(RESOURCE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    return new NextResponse(text || "Erro ao criar", { status: res.status });
  }

  const created = await res.json();
  return NextResponse.json(created, { status: 201 });
}
