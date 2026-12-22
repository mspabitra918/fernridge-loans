import { NextResponse } from "next/server";
import { createApplication } from "@/lib/applications";
import { localToday, validateApplication } from "@/components/apply/validation";
import type { ApplicationFormData } from "@/components/apply/types";

export async function POST(req: Request) {
  let data: ApplicationFormData;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!data || typeof data !== "object" || !data.loan || !data.personal || !data.employment || !data.banking || !data.consent)
    return NextResponse.json({ error: "Incomplete application." }, { status: 400 });

  // The server clock is UTC, which is already "tomorrow" for US applicants in
  // the evening, so accept a next pay date from yesterday (UTC) onwards.
  const yesterday = localToday(new Date(Date.now() - 24 * 60 * 60 * 1000));
  let errors: ReturnType<typeof validateApplication>;
  try {
    errors = validateApplication(data, { today: yesterday });
  } catch {
    // Wrong value types (e.g. a number where a string belongs).
    return NextResponse.json({ error: "Invalid application data." }, { status: 400 });
  }
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
  if (typeof data.personal.email !== "string" || typeof data.personal.firstName !== "string")
    return NextResponse.json({ error: "Invalid application data." }, { status: 400 });

  const app = createApplication(data);
  return NextResponse.json({ applicationId: app.id, firstName: app.firstName, email: app.email }, { status: 201 });
}
