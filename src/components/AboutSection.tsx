"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, GYM_STATS } from "@/lib/gym-data";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-reveal", {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        if (imageWrapRef.current) {
          gsap.fromTo(
            imageWrapRef.current,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        const counters =
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-target]") ??
          [];
        counters.forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const suffix = el.dataset.suffix || "";
          const formatComma = el.dataset.comma === "true";
          const padTwo = target < 10;
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              const rounded = Math.round(obj.val);
              const formatted = formatComma
                ? rounded.toLocaleString("en-IN")
                : padTwo
                  ? String(rounded).padStart(2, "0")
                  : String(rounded);
              el.textContent = `${formatted}${suffix}`;
            },
          });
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
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <div className="about-reveal mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
          <p className="font-mono-tech text-xs tracking-[0.28em] text-accent uppercase">
            02 / About Guha Fitness
          </p>
          <p className="font-mono-tech text-xs tracking-[0.22em] text-[#A0A0A0] uppercase">
            Biggest Warehouse Gym · Kanakapura Main Road
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Headline, Copy, Verified Highlights */}
          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              className="about-reveal font-display text-[clamp(2.8rem,6vw,5.75rem)] font-extrabold leading-[0.88] tracking-[-0.02em] text-white uppercase"
            >
              MORE THAN A GYM.
              <span className="mt-2 block text-[#A0A0A0]">
                A PLACE TO BECOME STRONGER.
              </span>
            </h2>

            <div className="about-reveal mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              <p>
                Spanning{" "}
                <strong className="font-semibold text-white">
                  7,700 sq. ft.
                </strong>{" "}
                on Kanakapura Main Road in Talaghattapura,{" "}
                <strong className="font-semibold text-white">
                  {BUSINESS_INFO.name}
                </strong>{" "}
                is equipped with dedicated imported machines for every major
                muscle group, Hyrox &amp; CrossFit conditioning zones, and
                structured coaching for real, measurable results.
              </p>
              <p>
                With{" "}
                <strong className="font-semibold text-white">
                  50+ members already achieving their fitness goals in just six
                  months
                </strong>
                , our community thrives on expert guidance, consistency, and
                visible progress. Your membership isn&apos;t just an
                expense — it&apos;s an investment in your health, confidence,
                and quality of life.
              </p>
            </div>

            {/* Verified Numerical Highlights */}
            <div className="about-reveal mt-12 border-t border-white/10 pt-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[0.7rem] tracking-[0.24em] text-white uppercase">
                  The Guha Standard
                </span>
                <span className="font-mono-tech text-[0.65rem] tracking-[0.16em] text-accent uppercase">
                  {BUSINESS_INFO.tagline}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:gap-x-6">
                {GYM_STATS.map((stat) => (
                  <div key={stat.id} className="group">
                    <p
                      data-target={stat.targetNumber}
                      data-suffix={stat.suffix}
                      data-comma={stat.formatComma ? "true" : "false"}
                      className="font-display text-5xl font-extrabold leading-none tracking-tight text-accent sm:text-6xl"
                    >
                      {stat.formatComma
                        ? `${stat.targetNumber.toLocaleString("en-IN")}${stat.suffix}`
                        : stat.targetNumber < 10
                          ? `0${stat.targetNumber}${stat.suffix}`
                          : `${stat.targetNumber}${stat.suffix}`}
                    </p>
                    <p className="mt-3 text-sm font-semibold tracking-wide text-white">
                      {stat.label}
                    </p>
                    <p className="font-mono-tech mt-1 text-[0.65rem] tracking-wider text-[#A0A0A0] uppercase">
                      {stat.sublabel}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-reveal mt-12">
              <a
                href="#programs"
                data-magnetic="true"
                className="group inline-flex min-h-12 items-center gap-3 border border-white/25 px-7 py-3.5 text-xs font-bold tracking-[0.2em] text-white uppercase transition-all duration-300 hover:border-accent hover:bg-accent hover:text-accent-ink"
              >
                <span>Explore Training Programs</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Large Editorial Gym Training Photograph */}
          <div className="about-reveal lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#151515]">
              <div
                ref={imageWrapRef}
                className="relative -inset-y-6 h-[calc(100%+3rem)] w-full will-change-transform"
              >
                <Image
                  src="/images/about-editorial.webp"
                  alt="Athlete performing a single-leg strength exercise in moody studio lighting"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono-tech text-[0.68rem] tracking-[0.22em] text-accent uppercase">
                  7,700 Sq. Ft. · Kanakapura Main Road
                </p>
                <p className="mt-1 text-sm text-[#D4D4D4]">
                  {BUSINESS_INFO.quote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
