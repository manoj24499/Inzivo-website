import { PLANS } from "@/lib/pricing";
import SignupForm from "./SignupForm";

const PLAN_IDS = PLANS.filter((p) => p.monthly !== null).map((p) => p.id);

function sanitizePlan(raw: string | undefined): string {
  return raw && PLAN_IDS.includes(raw) ? raw : "growth";
}

function sanitizeCycle(raw: string | undefined): "monthly" | "annual" {
  return raw === "monthly" ? "monthly" : "annual";
}

function sanitizeSeats(raw: string | undefined, planId: string): number {
  const plan = PLANS.find((p) => p.id === planId)!;
  const n = raw ? parseInt(raw, 10) : NaN;
  return Number.isFinite(n) && n > 0 ? n : (plan.minSeats ?? 1);
}

/**
 * The whole paid-signup journey (plan, org/admin details, payment) now
 * lives here, on the marketing site — checkin-app is only ever reached
 * directly for the final admin login, once payment is confirmed and
 * credentials exist. See lib/links.ts's APP_URL: every write below is a
 * cross-origin call to that app's public signup API.
 */
export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; cycle?: string; seats?: string; pv?: string; restore?: string }>;
}) {
  const params = await searchParams;
  const plan = sanitizePlan(params.plan);
  const cycle = sanitizeCycle(params.cycle);
  const seats = sanitizeSeats(params.seats, plan);

  return (
    <SignupForm
      initialPlan={plan}
      initialCycle={cycle}
      initialSeats={seats}
      restore={params.restore === "1"}
    />
  );
}
