"use client";

import { motion } from "framer-motion";
import { contact, site } from "@/data/site";

export function ContactBlock() {
  return (
    <section
      id="contact"
      className="bg-[color:var(--footer-bg)] px-4 py-20 text-[color:var(--footer-fg)] sm:px-6 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-[11px] tracking-[0.24em] uppercase opacity-40">Contact</p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
            Let&apos;s start your next interior.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed opacity-55">{site.description}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
        >
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase opacity-40">Phone</p>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="mt-1 block text-lg">
              {contact.phone}
            </a>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase opacity-40">Email</p>
            <a href={`mailto:${contact.email}`} className="mt-1 block text-lg">
              {contact.email}
            </a>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase opacity-40">Studio</p>
            <p className="mt-1 text-lg leading-snug">
              {contact.address}
              <br />
              {contact.city}
            </p>
            <p className="mt-2 text-sm opacity-45">{contact.hours}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
