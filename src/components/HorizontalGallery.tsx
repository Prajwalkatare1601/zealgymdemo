"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GALLERY_FRAMES } from "@/lib/gym-data";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinWrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Desktop: vertical mouse scroll drives smooth horizontal movement
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
        () => {
          const track = trackRef.current;
          const pinWrap = pinWrapRef.current;
          if (!track || !pinWrap) return;

          const getDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth + 64);

          const tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: pinWrap,
              start: "top top",
              end: () => `+=${getDistance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });

          // Subtle horizontal parallax inside each gallery photograph
          gsap.utils
            .toArray<HTMLElement>(".gallery-parallax-img")
            .forEach((img) => {
              gsap.fromTo(
                img,
                { scale: 1.1, xPercent: -4 },
                {
                  scale: 1.02,
                  xPercent: 4,
                  ease: "none",
                  scrollTrigger: {
                    trigger: img.closest(".gallery-slide"),
                    containerAnimation: tween,
                    start: "left right",
                    end: "right left",
                    scrub: true,
                  },
                }
              );
            });
        }
      );
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#151515]"
    >
      {/* Desktop Pinned Horizontal Stage / Mobile Native Swipeable Scroller */}
      <div
        ref={pinWrapRef}
        className="relative flex min-h-[auto] flex-col justify-center overflow-hidden py-20 lg:h-screen lg:py-0"
      >
        {/* Header Bar */}
        <div className="mx-auto mb-10 flex w-full max-w-[1440px] flex-col justify-between gap-4 px-5 sm:px-8 lg:mb-10 lg:flex-row lg:items-end lg:px-12">
          <div>
            <p className="font-mono-tech mb-2 text-xs tracking-[0.28em] text-accent uppercase">
              04 / Inside The Space
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-[clamp(2.8rem,5.5vw,5.2rem)] font-extrabold leading-[0.88] tracking-tight text-white uppercase"
            >
              THE TRAINING FLOOR.
            </h2>
          </div>
          <p className="font-mono-tech text-[0.7rem] tracking-[0.18em] text-[#A0A0A0] uppercase">
            Placeholder photography — replace with actual ZEALGYM spaces
          </p>
        </div>

        {/* Horizontal Track: Pinned on lg+, Native Scroll-Snap Swipe on Mobile/Tablet */}
        <div
          role="region"
          aria-label="ZealGym spaces gallery"
          tabIndex={0}
          className="overflow-x-auto px-5 pb-4 [scrollbar-width:none] snap-x snap-mandatory lg:overflow-visible lg:px-0 lg:pb-0"
        >
          <div
            ref={trackRef}
            className="flex w-max gap-6 lg:gap-10 lg:px-12"
          >
            {GALLERY_FRAMES.map((frame) => (
              <figure
                key={frame.id}
                data-cursor="VIEW"
                className="gallery-slide group relative w-[82vw] shrink-0 snap-start overflow-hidden bg-[#080808] sm:w-[68vw] lg:w-[56vw] xl:w-[48vw]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={frame.image}
                    alt={frame.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 82vw, 52vw"
                    className="gallery-parallax-img object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent"
                  />
                </div>

                <figcaption className="flex flex-col justify-between gap-2 border-t border-white/10 p-5 sm:flex-row sm:items-end sm:p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs text-accent">
                        {frame.index}
                      </span>
                      <span className="font-mono-tech text-[0.68rem] tracking-[0.2em] text-[#A0A0A0] uppercase">
                        {frame.zone}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
                      {frame.label}
                    </h3>
                  </div>
                  <p className="max-w-xs text-xs text-[#A0A0A0]">
                    {frame.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
