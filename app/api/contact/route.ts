import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact";

export async function POST(req: Request) {
  let body: Partial<ContactInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  // TODO: deliver the message to the support inbox or helpdesk (e.g. an email
  // provider or ticketing API). Until then it is accepted but not stored.

  return NextResponse.json({ ok: true }, { status: 201 });
}
