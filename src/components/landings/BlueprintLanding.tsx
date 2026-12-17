"use client";

import Image from "next/image";
import { images, process, projects, services, site } from "@/data/site";
import { ClientsRow, FadeIn, TestimonialsBlock } from "@/components/ui/SectionBits";

/** Home 1 — Jennifer Buchanan style: photo hero + clean 2-col about + portfolio */
export function BlueprintLanding() {
  return (
    <>
      <section className="relative h-[70vh] min-h-[420px] w-full sm:h-[78vh]">
        <Image
          src={images.heroOffice}
          alt="Modern commercial interior reception"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </section>

      <section id="about" className="px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <h1 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.15] tracking-[0.04em] uppercase">
              Award winning
              <br />
              full service
              <br />
              interior design firm
            </h1>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="text-base leading-relaxed text-black/65 sm:text-lg">{site.description}</p>
            <p className="mt-6 text-base leading-relaxed text-black/65">
              From residential renovations to hospitality and workplace interiors, we deliver strategic design that
              elevates how a space feels, functions, and represents your brand.
            </p>
          </FadeIn>
        </div>
      </section>

      <section id="work" className="border-t border-black/8 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xs tracking-[0.28em] uppercase text-black/45">Portfolio</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.04}>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#eee]">
                  <Image src={p.image} alt={p.title} fill className="object-cover transition duration-700 hover:scale-[1.03]" sizes="33vw" />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="text-sm tracking-[0.12em] uppercase">{p.title}</h3>
                  <span className="text-[11px] text-black/40">{p.type}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="border-t border-black/8 bg-[#f7f7f7] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xs tracking-[0.28em] uppercase text-black/45">Services</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.04}>
                <article className="overflow-hidden border border-black/10 bg-white">
                  <div className="relative aspect-[16/10]">
                    <Image src={s.image} alt={s.title} fill className="object-cover" sizes="33vw" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm tracking-[0.14em] uppercase">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-black/55">{s.body}</p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="border-t border-black/8 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xs tracking-[0.28em] uppercase text-black/45">Process</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-5">
            {process.map((step) => (
              <div key={step.step}>
                <div className="relative mb-4 aspect-[4/3] overflow-hidden bg-[#eee]">
                  <Image src={step.image} alt={step.title} fill className="object-cover" sizes="20vw" />
                </div>
                <p className="text-xs tracking-[0.2em] text-black/35">{step.step}</p>
                <h3 className="mt-2 text-sm tracking-[0.14em] uppercase">{step.title}</h3>
                <p className="mt-2 text-sm text-black/55">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientsRow />
      <TestimonialsBlock />
    </>
  );
}
