import { PageShell } from "@/components/PageShell";
import { SpatialLanding } from "@/components/landings/SpatialLanding";

export const metadata = { title: "Home 4 · Split" };

export default function SpatialPage() {
  return (
    <PageShell>
      <SpatialLanding />
    </PageShell>
  );
}
