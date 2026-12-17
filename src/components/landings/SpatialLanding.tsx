"use client";

import Image from "next/image";
import { images, process, projects, services, site, stats, testimonials } from "@/data/site";
import { ClientsRow, FadeIn, ImageMarquee } from "@/components/ui/SectionBits";

/** Home 4 — Split alternating case studies */
export function SpatialLanding() {
  return (
    <>
      <section className="grid min-h-[85vh] lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-[#f5f5f5] px-4 py-20 sm:px-10">
          <p className="text-[11px] tracking-[0.24em] uppercase text-black/40">Home 4 · Split</p>
          <h1 className="mt-4 text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.05]">
            Interiors shaped room by room
          </h1>
          <p className="mt-5 max-w-md text-base text-black/60">{site.description}</p>
          <a href="#work" className="mt-8 inline-flex w-fit bg-[#111] px-6 py-3.5 text-[11px] tracking-[0.18em] uppercase text-white">
            See case studies
          </a>
        </div>
        <div className="relative min-h-[360px]">
          <Image src={images.heroLiving} alt="Living room interior" fill priority className="object-cover" sizes="50vw" />
        </div>
      </section>

      <section id="about" className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-t border-black/10 pt-4">
              <p className="text-3xl font-medium">{s.value}</p>
              <p className="mt-1 text-xs text-black/45">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <ImageMarquee />

      <section id="work" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-16">
          {projects.map((p, i) => (
            <FadeIn
              key={p.title}
              className={`grid items-stretch gap-0 overflow-hidden border border-black/10 lg:grid-cols-2 ${
                i % 2 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[380px]">
                <Image src={p.image} alt={p.title} fill className="object-cover" sizes="50vw" />
              </div>
              <div className="flex flex-col justify-center bg-white p-8 sm:p-12">
                <p className="text-[11px] tracking-[0.18em] uppercase text-black/40">
                  {p.type} · {p.year}
                </p>
                <h2 className="mt-3 text-3xl font-medium">{p.title}</h2>
                <p className="mt-4 text-base text-black/60">{p.note}</p>
                <p className="mt-6 text-sm text-black/40">Timeline · {p.duration}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="services" className="border-t border-black/8 bg-[#f7f7f7] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-medium">What we design</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="bg-white p-6">
                <div className="relative mb-5 aspect-[16/10] overflow-hidden">
                  <Image src={s.image} alt={s.title} fill className="object-cover" sizes="33vw" />
                </div>
                <h3 className="text-sm tracking-[0.12em] uppercase">{s.title}</h3>
                <p className="mt-2 text-sm text-black/55">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="px-4 py-20 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:flex-row">
          {process.map((step) => (
            <div key={step.step} className="flex-1 overflow-hidden border border-black/10">
              <div className="relative aspect-[4/3]">
                <Image src={step.image} alt={step.title} fill className="object-cover" sizes="20vw" />
              </div>
              <div className="border-t border-black/10 p-4">
                <p className="text-xs text-black/35">{step.step}</p>
                <h3 className="mt-2 text-sm tracking-[0.12em] uppercase">{step.title}</h3>
                <p className="mt-2 text-sm text-black/55">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClientsRow />

      <section id="testimonials" className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote key={t.author} className="overflow-hidden border border-black/10">
              <div className="relative aspect-[16/10]">
                <Image src={t.image} alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="p-6">
                <p className="text-base leading-relaxed text-black/70">“{t.quote}”</p>
                <footer className="mt-5 text-xs tracking-[0.12em] uppercase text-black/40">{t.author}</footer>
              </div>
            </blockquote>
          ))}
        </div>
      </section>
    </>
  );
}
