"use client";

import Image from "next/image";
import { images, process, projects, services, site, testimonials } from "@/data/site";
import { ClientsRow, FadeIn } from "@/components/ui/SectionBits";

/** Home 3 — Editorial large-image storytelling */
export function EditorialLanding() {
  return (
    <>
      <section className="px-4 pb-10 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-[11px] tracking-[0.28em] uppercase text-black/40">Home 3 · Editorial</p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.8rem,8vw,5.5rem)] leading-[0.95]">
            Rooms written in light
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-black/55">{site.tagline}</p>
        </div>
        <div className="relative mx-auto mt-12 aspect-[21/9] max-w-7xl overflow-hidden">
          <Image src={images.heroDining} alt="Editorial living interior" fill priority className="object-cover" sizes="100vw" />
        </div>
      </section>

      <section id="about" className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <FadeIn>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight">
              Every corridor deserves a first sentence.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-black/60">{site.description}</p>
          </FadeIn>
          <FadeIn delay={0.08} className="relative min-h-[280px]">
            <Image src={images.detail5} alt="" fill className="object-cover" sizes="40vw" />
          </FadeIn>
        </div>
      </section>

      <section id="work" className="border-t border-black/8 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl space-y-20">
          {projects.slice(0, 4).map((p, i) => (
            <FadeIn key={p.title} className={`grid items-center gap-8 md:grid-cols-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative aspect-[5/4] md:col-span-7">
                <Image src={p.image} alt={p.title} fill className="object-cover" sizes="60vw" />
              </div>
              <div className="md:col-span-5">
                <p className="text-[10px] tracking-[0.24em] uppercase text-black/40">
                  {p.type} / {p.year}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-4xl">{p.title}</h3>
                <p className="mt-4 text-base text-black/60">{p.note}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="services" className="border-t border-black/8 bg-[#f7f7f7] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl">Services index</h2>
          <ul className="mt-8 divide-y divide-black/10">
            {services.map((s, i) => (
              <li key={s.title} className="grid items-center gap-4 py-5 sm:grid-cols-[5rem_6rem_1fr_1.4fr]">
                <span className="text-black/30">0{i + 1}</span>
                <div className="relative aspect-square overflow-hidden">
                  <Image src={s.image} alt="" fill className="object-cover" sizes="96px" />
                </div>
                <span className="text-sm tracking-[0.12em] uppercase">{s.title}</span>
                <span className="text-sm text-black/55">{s.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="process" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl space-y-8">
          <h2 className="font-[family-name:var(--font-display)] text-3xl">Chapters</h2>
          {process.map((step) => (
            <div key={step.step} className="grid gap-5 border-l-2 border-black/15 pl-6 sm:grid-cols-[9rem_1fr] sm:items-center">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={step.image} alt={step.title} fill className="object-cover" sizes="180px" />
              </div>
              <div className="flex gap-5">
                <span className="text-2xl text-black/25">{step.step}</span>
                <div>
                  <h3 className="text-sm tracking-[0.14em] uppercase">{step.title}</h3>
                  <p className="mt-2 text-sm text-black/55">{step.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClientsRow />

      <section id="testimonials" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl space-y-10">
          {testimonials.map((t) => (
            <FadeIn key={t.author} className="grid items-center gap-6 sm:grid-cols-[12rem_1fr]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={t.image} alt="" fill className="object-cover" sizes="200px" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl leading-snug sm:text-3xl">
                  “{t.quote}”
                </p>
                <p className="mt-4 text-xs tracking-[0.16em] uppercase text-black/40">{t.author}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
