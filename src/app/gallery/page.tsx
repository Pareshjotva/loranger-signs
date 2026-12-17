import { PageShell } from "@/components/PageShell";
import { GalleryLanding } from "@/components/landings/GalleryLanding";

export const metadata = { title: "Home 2 · Refit" };

export default function GalleryPage() {
  return (
    <PageShell>
      <GalleryLanding />
    </PageShell>
  );
}
