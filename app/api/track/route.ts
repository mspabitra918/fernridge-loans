import { NextResponse } from "next/server";
import { findApplication } from "@/lib/applications";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: { email?: unknown; applicationId?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email : "";
  const id = typeof body.applicationId === "string" ? body.applicationId : "";
  if (!EMAIL.test(email.trim()) || !/^\d{5}$/.test(id.trim()))
    return NextResponse.json({ error: "Enter your email and 5-digit application ID." }, { status: 422 });

  const app = findApplication(id, email);
  // Same response whether the ID doesn't exist or the email doesn't match,
  // so the endpoint can't be used to discover valid IDs.
  if (!app)
    return NextResponse.json(
      { error: "We couldn't find an application with that email and ID. Check both and try again." },
      { status: 404 },
    );

  return NextResponse.json({
    applicationId: app.id,
    firstName: app.firstName,
    amount: app.amount,
    loanTerm: app.loanTerm,
    stage: app.stage,
    submittedAt: app.submittedAt,
    updatedAt: app.updatedAt,
  });
}
