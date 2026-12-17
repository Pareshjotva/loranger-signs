import { PageShell } from "@/components/PageShell";
import { KineticLanding } from "@/components/landings/KineticLanding";

export const metadata = { title: "Home 6 · Gallery" };

export default function KineticPage() {
  return (
    <PageShell>
      <KineticLanding />
    </PageShell>
  );
}
