"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ClientMark } from "@/components/ClientMarks";
import { clients, images, testimonials } from "@/data/site";

export function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageMarquee() {
  const imgs = [
    images.detail1,
    images.detail2,
    images.detail3,
    images.detail4,
    images.detail5,
    images.detail6,
    images.bath,
    images.hallway,
    images.heroKitchen,
  ];
  const strip = [...imgs, ...imgs];

  return (
    <section className="overflow-hidden border-y border-[color:var(--border)] bg-[color:var(--muted)] py-4">
      <div className="flex animate-[marquee_40s_linear_infinite] gap-3">
        {strip.map((src, i) => (
          <div key={`${src}-${i}`} className="relative h-28 w-44 shrink-0 sm:h-36 sm:w-56">
            <Image src={src} alt="" fill className="object-cover" sizes="224px" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function ClientsRow() {
  return (
    <section
      id="clients"
      className="border-t border-[color:var(--border)] bg-[color:var(--muted)] px-4 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] tracking-[0.24em] uppercase opacity-45">Selected clients</p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {clients.map((c) => (
            <div
              key={c.name}
              className="border border-[color:var(--border)] bg-[color:var(--panel)] px-3 py-6 transition hover:border-[color:var(--fg)]/25"
            >
              <ClientMark name={c.name} mark={c.mark} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsBlock() {
  return (
    <section id="testimonials" className="bg-[color:var(--bg)] px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-xs tracking-[0.28em] uppercase opacity-45">Testimonials</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeIn key={t.author} delay={i * 0.06}>
              <article className="overflow-hidden border border-[color:var(--border)] bg-[color:var(--panel)]">
                <div className="relative aspect-[16/10]">
                  <Image src={t.image} alt="" fill className="object-cover" sizes="33vw" />
                </div>
                <blockquote className="p-6">
                  <p className="text-base leading-relaxed opacity-80">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-5 text-sm opacity-45">
                    <span className="block tracking-[0.06em] uppercase">{t.author}</span>
                    <span className="mt-1 block text-xs">{t.role}</span>
                  </footer>
                </blockquote>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
