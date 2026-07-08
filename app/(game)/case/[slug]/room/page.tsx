import { redirect } from "next/navigation";
import { getCase } from "@/content/cases";
import { getPlayer } from "@/lib/session";
import { canPlayCase } from "@/lib/entitlement";
import CaseLauncher from "@/components/CaseLauncher";

export default async function RoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseContent = getCase(slug);
  if (!caseContent) redirect("/precinct");

  const player = await getPlayer();
  const gate = await canPlayCase(player.id, slug);
  if (!gate.allowed) redirect("/paywall");

  return (
    // No min-h-screen here: the room sizes itself to the viewport and the
    // page must not scroll behind it.
    <main>
      <CaseLauncher slug={slug} solo={Boolean(caseContent!.coop)} />
    </main>
  );
}
