"use client";

import Image from "next/image";
import { useState } from "react";
import { faq, images, process, projects, services, site, stats, testimonials } from "@/data/site";
import { ClientsRow, FadeIn, ImageMarquee } from "@/components/ui/SectionBits";

/** Home 2 — Refit Framer style: conversion landing with stats, marquee, FAQ */
export function GalleryLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <section className="relative overflow-hidden bg-[#f4f4f4] px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeIn>
            <p className="text-[11px] tracking-[0.24em] uppercase text-black/40">Home improvement · interiors</p>
            <h1 className="mt-4 text-[clamp(2.2rem,5.5vw,4.2rem)] font-medium leading-[1.05] tracking-tight">
              Your trusted partner for quality interior design
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-black/60">
              {site.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="bg-[#111] px-6 py-3.5 text-[11px] tracking-[0.18em] uppercase text-white">
                Get a free quote
              </a>
              <a href="#work" className="border border-black/20 bg-white px-6 py-3.5 text-[11px] tracking-[0.18em] uppercase">
                View projects
              </a>
            </div>
            <blockquote className="mt-10 max-w-md border-l-2 border-black/20 pl-4 text-sm leading-relaxed text-black/55">
              “{testimonials[0].quote}”
              <footer className="mt-2 text-xs tracking-[0.12em] uppercase text-black/40">{testimonials[0].author}</footer>
            </blockquote>
          </FadeIn>
          <FadeIn delay={0.1} className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6]">
            <Image src={images.heroKitchen} alt="Renovated kitchen interior" fill className="object-cover" priority sizes="50vw" />
          </FadeIn>
        </div>
      </section>

      <section id="about" className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Welcome to the studio</h2>
            <p className="mt-5 text-base leading-relaxed text-black/60">
              We transform kitchens, living rooms, workplaces, and hospitality spaces with clear communication and
              expert guidance at every step.
            </p>
            <a href="#contact" className="mt-8 inline-block text-[11px] tracking-[0.18em] uppercase underline underline-offset-4">
              Start your project
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[images.detail1, images.detail2, images.detail4, images.bath].map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden">
                <Image src={src} alt="" fill className="object-cover" sizes="25vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImageMarquee />

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-t border-black/10 pt-5">
              <p className="text-3xl font-medium sm:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm text-black/50">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="border-t border-black/8 bg-[#f7f7f7] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-medium tracking-tight">Services</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.04} className="overflow-hidden bg-white">
                <div className="relative aspect-[16/10]">
                  <Image src={s.image} alt={s.title} fill className="object-cover" sizes="33vw" />
                </div>
                <div className="p-5">
                  <h3 className="text-sm tracking-[0.12em] uppercase">{s.title}</h3>
                  <p className="mt-2 text-sm text-black/55">{s.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-14">
          <h2 className="text-3xl font-medium tracking-tight">Our work</h2>
          {projects.slice(0, 4).map((p, i) => (
            <FadeIn key={p.title} className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image src={p.image} alt={p.title} fill className="object-cover" sizes="50vw" />
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-black/40">
                  {p.type} · {p.duration}
                </p>
                <h3 className="mt-2 text-2xl font-medium sm:text-3xl">{p.title}</h3>
                <p className="mt-4 text-base text-black/60">{p.note}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="process" className="border-t border-black/8 bg-[#f7f7f7] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-medium tracking-tight">How we work</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-5">
            {process.map((step) => (
              <div key={step.step} className="overflow-hidden bg-white">
                <div className="relative aspect-[4/3]">
                  <Image src={step.image} alt={step.title} fill className="object-cover" sizes="20vw" />
                </div>
                <div className="p-4">
                  <p className="text-xs text-black/35">{step.step}</p>
                  <h3 className="mt-2 text-sm font-medium tracking-[0.08em] uppercase">{step.title}</h3>
                  <p className="mt-2 text-sm text-black/55">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-medium tracking-tight">Client reviews</h2>
          <div className="mt-10 flex gap-4 overflow-x-auto pb-4">
            {testimonials.map((t) => (
              <article key={t.author} className="min-w-[280px] max-w-sm overflow-hidden border border-black/10 bg-[#fafafa]">
                <div className="relative aspect-[16/10]">
                  <Image src={t.image} alt="" fill className="object-cover" sizes="280px" />
                </div>
                <div className="p-6">
                  <p className="text-base leading-relaxed text-black/70">“{t.quote}”</p>
                  <p className="mt-5 text-xs tracking-[0.14em] uppercase text-black/40">{t.author}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/8 bg-[#f4f4f4] px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-medium tracking-tight">FAQs</h2>
            <p className="mt-4 text-black/55">Common questions before a renovation or interior project.</p>
          </div>
          <div className="space-y-2">
            {faq.map((item, i) => (
              <div key={item.q} className="border border-black/10 bg-white">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-4 py-4 text-left text-sm font-medium"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {item.q}
                  <span className="text-lg opacity-40">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <p className="border-t border-black/8 px-4 py-4 text-sm text-black/55">{item.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientsRow />
    </>
  );
}
