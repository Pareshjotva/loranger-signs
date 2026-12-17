import { PageShell } from "@/components/PageShell";
import { MaterialsLanding } from "@/components/landings/MaterialsLanding";

export const metadata = { title: "Home 5 · Services" };

export default function MaterialsPage() {
  return (
    <PageShell>
      <MaterialsLanding />
    </PageShell>
  );
}
