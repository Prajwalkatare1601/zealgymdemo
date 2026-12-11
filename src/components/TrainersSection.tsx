"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DEMO_TRAINERS } from "@/lib/gym-data";

gsap.registerPlugin(ScrollTrigger);

export default function TrainersSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".trainer-item", {
          y: 42,
          opacity: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="trainers"
      ref={sectionRef}
      aria-labelledby="trainers-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech mb-4 text-xs tracking-[0.28em] text-accent uppercase">
              05 / Coaching Team
            </p>
            <h2
              id="trainers-heading"
              className="font-display text-[clamp(3rem,6.5vw,6.2rem)] font-extrabold leading-[0.86] tracking-[-0.025em] text-white uppercase"
            >
              GUIDED BY
              <span className="block text-[#A0A0A0]">DISCIPLINE.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              Hover or focus a portrait to preview coaching specialisations.
            </p>
            <p className="font-mono-tech mt-2 inline-block border border-accent/40 bg-[#151515] px-3 py-1 text-[0.65rem] tracking-[0.18em] text-accent uppercase">
              Demo Trainer Profiles — Replace with actual coach details
            </p>
          </div>
        </div>

        {/* Large Portrait Showcase */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {DEMO_TRAINERS.map((trainer, index) => (
            <article
              key={trainer.id}
              tabIndex={0}
              className="trainer-item group relative overflow-hidden bg-[#151515] transition-colors duration-500 hover:bg-[#1D1D1D] focus-visible:outline-2"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 group-focus-within:scale-105"
                />

                {/* Smooth dark gradient transition on hover/focus */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95 group-focus-within:opacity-95"
                />

                {/* Explicit Demo Label */}
                <div className="absolute top-4 left-4 bg-[#080808]/85 px-3 py-1.5 font-mono-tech text-[0.62rem] tracking-[0.2em] text-accent uppercase backdrop-blur-sm">
                  Demo Profile · 0{index + 1}
                </div>

                {/* Hover / Focus Reveal Overlay (visible by default on touch screens) */}
                <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-500 ease-out sm:p-7">
                  <p className="font-mono-tech text-[0.68rem] tracking-[0.2em] text-accent uppercase opacity-100 transition-all duration-300 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100">
                    {trainer.specialisation}
                  </p>
                  <h3 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
                    {trainer.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#D4D4D4] opacity-100 transition-all delay-75 duration-300 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100">
                    {trainer.role}
                  </p>
                  <p className="font-mono-tech mt-3 border-t border-white/15 pt-3 text-[0.65rem] tracking-wider text-[#A0A0A0] uppercase opacity-100 transition-all delay-100 duration-300 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100">
                    {trainer.credentialsPlaceholder}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


