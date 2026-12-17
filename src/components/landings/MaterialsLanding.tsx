"use client";

import Image from "next/image";
import { useState } from "react";
import { faq, images, process, projects, services, site, testimonials } from "@/data/site";
import { ClientsRow, FadeIn, ImageMarquee } from "@/components/ui/SectionBits";

/** Home 5 — Service-led renovation landing */
export function MaterialsLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <section className="relative h-[62vh] min-h-[380px]">
        <Image src={images.heroBedroom} alt="Bedroom interior design" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex items-end px-4 pb-12 sm:px-6 sm:pb-16">
          <div className="mx-auto w-full max-w-7xl text-white">
            <p className="text-[11px] tracking-[0.24em] uppercase text-white/60">Home 5 · Services</p>
            <h1 className="mt-3 max-w-2xl text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.05]">
              Design services for every room
            </h1>
            <a href="#contact" className="mt-6 inline-block bg-white px-6 py-3.5 text-[11px] tracking-[0.18em] uppercase text-black">
              Request a consult
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-medium">What we offer</h2>
          <p className="mt-3 max-w-xl text-black/55">{site.tagline}</p>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.03} className="grid gap-5 sm:grid-cols-2 sm:items-center">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={s.image} alt={s.title} fill className="object-cover" sizes="40vw" />
                </div>
                <div>
                  <h3 className="text-sm tracking-[0.14em] uppercase">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/55">{s.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ImageMarquee />

      <section id="about" className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3]">
            <Image src={images.detail6} alt="" fill className="object-cover" sizes="50vw" />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-medium">A calm, complete process</h2>
            <p className="mt-5 text-base text-black/60">{site.description}</p>
            <div className="mt-8 space-y-4">
              {process.map((step) => (
                <div key={step.step} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-black/10 pt-4">
                  <div className="relative aspect-square overflow-hidden">
                    <Image src={step.image} alt="" fill className="object-cover" sizes="72px" />
                  </div>
                  <div>
                    <p className="text-xs text-black/35">{step.step}</p>
                    <h3 className="mt-1 text-sm tracking-[0.12em] uppercase">{step.title}</h3>
                    <p className="mt-1 text-sm text-black/55">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="border-t border-black/8 bg-[#f7f7f7] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-medium">Recent projects</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 6).map((p) => (
              <article key={p.title}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={p.image} alt={p.title} fill className="object-cover" sizes="33vw" />
                </div>
                <h3 className="mt-3 text-sm tracking-[0.12em] uppercase">{p.title}</h3>
                <p className="mt-1 text-sm text-black/50">{p.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-medium">FAQs</h2>
            <div className="mt-8 space-y-2">
              {faq.map((item, i) => (
                <div key={item.q} className="border border-black/10">
                  <button
                    type="button"
                    className="flex w-full justify-between px-4 py-4 text-left text-sm font-medium"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {item.q}
                    <span className="opacity-40">{openFaq === i ? "−" : "+"}</span>
                  </button>
                  {openFaq === i && <p className="border-t border-black/8 px-4 py-4 text-sm text-black/55">{item.a}</p>}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-medium">Clients say</h2>
            <div className="mt-8 space-y-6">
              {testimonials.map((t) => (
                <blockquote key={t.author} className="grid grid-cols-[5rem_1fr] gap-4 border-l-2 border-black/15 pl-5">
                  <div className="relative aspect-square overflow-hidden">
                    <Image src={t.image} alt="" fill className="object-cover" sizes="80px" />
                  </div>
                  <div>
                    <p className="text-base text-black/70">“{t.quote}”</p>
                    <footer className="mt-3 text-xs uppercase tracking-[0.12em] text-black/40">{t.author}</footer>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClientsRow />
    </>
  );
}
