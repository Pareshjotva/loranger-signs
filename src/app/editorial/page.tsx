import { PageShell } from "@/components/PageShell";
import { EditorialLanding } from "@/components/landings/EditorialLanding";

export const metadata = { title: "Home 3 · Editorial" };

export default function EditorialPage() {
  return (
    <PageShell>
      <EditorialLanding />
    </PageShell>
  );
}
