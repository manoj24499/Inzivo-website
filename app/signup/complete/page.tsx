import CompleteClient from "./CompleteClient";

export default async function SignupCompletePage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; cancelled?: string }>;
}) {
  const { ref, cancelled } = await searchParams;
  return <CompleteClient checkoutRef={ref ?? null} initiallyCancelled={cancelled === "1"} />;
}
