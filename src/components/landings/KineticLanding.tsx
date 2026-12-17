"use client";

import Image from "next/image";
import { clients, images, process, projects, services, site, testimonials } from "@/data/site";
import { ClientMark } from "@/components/ClientMarks";
import { FadeIn } from "@/components/ui/SectionBits";

/** Home 6 — Dark photographic gallery showcase */
export function KineticLanding() {
  return (
    <>
      <section className="relative h-[88vh] min-h-[480px]">
        <Image src={images.heroLobby} alt="Hotel lobby interior" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40" />
        <div className="absolute inset-0 flex flex-col justify-end px-4 pb-16 sm:px-6 sm:pb-20">
          <div className="mx-auto w-full max-w-7xl">
            <p className="text-[11px] tracking-[0.28em] uppercase text-white/50">Home 6 · Gallery</p>
            <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.95] text-white">
              {site.name}
            </h1>
            <p className="mt-4 max-w-md text-base text-white/65">
              A photographic showcase of interiors — quiet rooms, strong materials, lasting presence.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="border-b border-white/10 px-4 py-16 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-md font-[family-name:var(--font-display)] text-3xl text-white sm:text-4xl">
            Spaces curated like a private collection
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-white/50">{site.description}</p>
        </div>
      </section>

      <section id="work" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xs tracking-[0.28em] uppercase text-white/40">Portfolio</h2>
          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {projects.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.04} className="mb-4 break-inside-avoid">
                <div className={`relative overflow-hidden ${i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                  <Image src={p.image} alt={p.title} fill className="object-cover" sizes="33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-0 p-4">
                    <p className="text-[10px] tracking-[0.18em] uppercase text-white/50">{p.type}</p>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl text-white">{p.title}</h3>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="border-t border-white/10 bg-[#171717] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-white">Services</h2>
          <div className="mt-8 flex gap-4 overflow-x-auto pb-2">
            {services.map((s) => (
              <article key={s.title} className="min-w-[260px] border border-white/10 bg-black/30">
                <div className="relative aspect-[16/10]">
                  <Image src={s.image} alt={s.title} fill className="object-cover" sizes="260px" />
                </div>
                <div className="p-5">
                  <h3 className="text-sm tracking-[0.12em] uppercase text-white/85">{s.title}</h3>
                  <p className="mt-2 text-sm text-white/45">{s.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-white">Process</h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-5">
            {process.map((step) => (
              <div key={step.step} className="overflow-hidden border border-white/10">
                <div className="relative aspect-[4/3]">
                  <Image src={step.image} alt={step.title} fill className="object-cover" sizes="20vw" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/35">{step.step}</p>
                  <h3 className="mt-3 text-lg text-white">{step.title}</h3>
                  <p className="mt-2 text-xs text-white/45">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="overflow-hidden border-y border-white/10 bg-[#151515] py-10">
        <div className="flex animate-[marquee_28s_linear_infinite] gap-6 px-4 text-white">
          {[...clients, ...clients].map((c, i) => (
            <div
              key={`${c.name}-${i}`}
              className="flex min-w-[140px] items-center justify-center border border-white/10 bg-black/30 px-4 py-5"
            >
              <ClientMark name={c.name} mark={c.mark} />
            </div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
          {testimonials.map((t) => (
            <FadeIn key={t.author}>
              <div className="relative mb-5 aspect-[4/5] overflow-hidden">
                <Image src={t.image} alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <p className="font-[family-name:var(--font-display)] text-xl leading-snug text-white">
                “{t.quote}”
              </p>
              <p className="mt-4 text-xs tracking-[0.16em] uppercase text-white/40">{t.author}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="px-4 pb-8 sm:px-6">
        <div className="relative mx-auto aspect-[21/8] max-w-7xl overflow-hidden">
          <Image src={images.heroKitchen} alt="" fill className="object-cover opacity-80" sizes="100vw" />
        </div>
      </section>
    </>
  );
}
