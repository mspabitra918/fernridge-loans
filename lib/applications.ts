// Server-only application store backing /api/apply/submit and /api/track.
//
// TODO: replace with the real database (the loan_applications table). This
// in-memory version resets whenever the server restarts and is not shared
// between server instances. It is enough to demo apply → track end to end.
//
// It deliberately keeps only what tracking needs: never the SSN, ID or bank
// account numbers from the submitted payload.
import "server-only";
import { applicationStages } from "@/data/content";
import type { ApplicationFormData } from "@/components/apply/types";

export type StageId = (typeof applicationStages)[number]["id"];

export type StoredApplication = {
  id: string;
  email: string;
  firstName: string;
  amount: number;
  loanTerm: number;
  stage: StageId;
  submittedAt: string;
  updatedAt: string;
};

const globalStore = globalThis as unknown as { __fernridgeApps?: Map<string, StoredApplication> };
const store = (globalStore.__fernridgeApps ??= new Map());

/** 5-digit public application ID, as referenced in the confirmation email. */
function newId() {
  for (let i = 0; i < 50; i++) {
    const id = String(10000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 90000));
    if (!store.has(id)) return id;
  }
  throw new Error("Application ID space exhausted");
}

export function createApplication(data: ApplicationFormData): StoredApplication {
  const now = new Date().toISOString();
  const app: StoredApplication = {
    id: newId(),
    email: data.personal.email.trim().toLowerCase(),
    firstName: data.personal.firstName.trim(),
    amount: data.loan.amount,
    loanTerm: data.loan.loanTerm,
    stage: "received",
    submittedAt: now,
    updatedAt: now,
  };
  store.set(app.id, app);
  return app;
}

/** Returns the application only if both the ID and the email match. */
export function findApplication(id: string, email: string): StoredApplication | null {
  const app = store.get(id.trim());
  if (!app || app.email !== email.trim().toLowerCase()) return null;
  return app;
}
