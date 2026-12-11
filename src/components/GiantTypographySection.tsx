"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function SplitOutlineWord({
  word,
  charClass,
  fillClass,
  accent = false,
}: {
  word: string;
  charClass: string;
  fillClass: string;
  accent?: boolean;
}) {
  return (
    <span className="inline-flex justify-center">
      {word.split("").map((char, idx) => (
        <span
          key={`${word}-${idx}`}
          className={`${charClass} relative inline-block select-none`}
        >
          {/* Outlined base layer */}
          <span
            aria-hidden="true"
            className={accent ? "text-stroke-accent" : "text-stroke-white"}
          >
            {char}
          </span>
          {/* Solid white/accent fill layer revealed via clip-path */}
          <span
            aria-hidden="true"
            className={`${fillClass} absolute inset-0 ${
              accent ? "text-accent" : "text-white"
            }`}
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
          >
            {char}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function GiantTypographySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const wordBuiltRef = useRef<HTMLDivElement | null>(null);
  const wordNotRef = useRef<HTMLDivElement | null>(null);
  const wordBornRef = useRef<HTMLDivElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const finalRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Desktop & Tablet pinned scroll-scrubbed cinema sequence
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=3000",
              pin: true,
              scrub: 1.05,
              anticipatePin: 1,
            },
          });

          // Initial states
          gsap.set(".built-char", { opacity: 0, yPercent: 45 });
          gsap.set(".not-char", { opacity: 0, yPercent: 55 });
          gsap.set(".born-char", { opacity: 0, scale: 1.65 });
          gsap.set(wordBuiltRef.current, { scale: 0.78 });
          gsap.set(bgRef.current, { opacity: 0, scale: 1.18 });
          gsap.set(finalRef.current, { opacity: 0, y: 70 });

          // 1-2. "BUILT" character stagger in on deep black
          tl.to(".built-char", {
            opacity: 1,
            yPercent: 0,
            duration: 1.2,
            stagger: 0.14,
            ease: "power3.out",
          })
            // 3. "BUILT" scales up dramatically across the viewport
            .to(wordBuiltRef.current, {
              scale: 1.22,
              duration: 1.4,
              ease: "power2.inOut",
            })
            // Settle BUILT up slightly & bring "NOT" in staggered
            .to(
              wordBuiltRef.current,
              {
                scale: 1,
                duration: 1.1,
                ease: "power2.out",
              },
              "+=0.1"
            )
            .to(
              ".not-char",
              {
                opacity: 1,
                yPercent: 0,
                duration: 0.9,
                stagger: 0.14,
                ease: "power3.out",
              },
              "<0.15"
            )
            // 5. "BORN." enters with powerful scale-lock
            .to(".born-char", {
              opacity: 1,
              scale: 1,
              duration: 1.25,
              stagger: 0.12,
              ease: "power4.out",
            })
            // 6. Outlined typography transitions cleanly to solid white + accent
            .to(
              ".built-fill, .not-fill, .born-fill",
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.4,
                stagger: 0.05,
                ease: "power2.inOut",
              },
              "+=0.15"
            )
            // 7. Reveal cinematic gym photography behind the solid typography
            .to(
              bgRef.current,
              {
                opacity: 0.56,
                scale: 1.0,
                duration: 1.6,
                ease: "power2.out",
              },
              "<0.2"
            )
            // 8. Transition to final manifesto screen: GREATNESS IS EARNED. EVERY SINGLE DAY.
            .to(
              stackRef.current,
              {
                opacity: 0.08,
                scale: 0.9,
                y: -48,
                duration: 1.3,
                ease: "power2.inOut",
              },
              "+=0.45"
            )
            .to(
              finalRef.current,
              {
                opacity: 1,
                y: 0,
                duration: 1.3,
                ease: "power3.out",
              },
              "<0.35"
            );

          if (progressBarRef.current) {
            tl.to(
              progressBarRef.current,
              {
                scaleX: 1,
                duration: tl.duration(),
                ease: "none",
              },
              0
            );
          }
        }
      );

      // Mobile adapted pinned sequence (tighter scroll range + mobile scale)
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 767px)",
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=1900",
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
            },
          });

          gsap.set(".built-char", { opacity: 0, yPercent: 35 });
          gsap.set(".not-char", { opacity: 0, yPercent: 40 });
          gsap.set(".born-char", { opacity: 0, scale: 1.45 });
          gsap.set(wordBuiltRef.current, { scale: 0.88 });
          gsap.set(bgRef.current, { opacity: 0, scale: 1.12 });
          gsap.set(finalRef.current, { opacity: 0, y: 40 });

          tl.to(".built-char", {
            opacity: 1,
            yPercent: 0,
            duration: 1.0,
            stagger: 0.1,
            ease: "power3.out",
          })
            .to(wordBuiltRef.current, {
              scale: 1.12,
              duration: 1.0,
              ease: "power2.inOut",
            })
            .to(wordBuiltRef.current, {
              scale: 1,
              duration: 0.8,
              ease: "power2.out",
            })
            .to(
              ".not-char",
              {
                opacity: 1,
                yPercent: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
              },
              "<0.1"
            )
            .to(".born-char", {
              opacity: 1,
              scale: 1,
              duration: 1.0,
              stagger: 0.08,
              ease: "power4.out",
            })
            .to(".built-fill, .not-fill, .born-fill", {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              stagger: 0.04,
              ease: "power2.inOut",
            })
            .to(
              bgRef.current,
              {
                opacity: 0.52,
                scale: 1.0,
                duration: 1.2,
                ease: "power2.out",
              },
              "<0.15"
            )
            .to(
              stackRef.current,
              {
                opacity: 0.08,
                scale: 0.92,
                y: -30,
                duration: 1.0,
                ease: "power2.inOut",
              },
              "+=0.35"
            )
            .to(
              finalRef.current,
              {
                opacity: 1,
                y: 0,
                duration: 1.0,
                ease: "power3.out",
              },
              "<0.25"
            );

          if (progressBarRef.current) {
            tl.to(
              progressBarRef.current,
              {
                scaleX: 1,
                duration: tl.duration(),
                ease: "none",
              },
              0
            );
          }
        }
      );

      // Reduced motion fallback: fully revealed static manifesto composition
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".built-char, .not-char, .born-char", {
          opacity: 1,
          yPercent: 0,
          scale: 1,
        });
        gsap.set(".built-fill, .not-fill, .born-fill", {
          clipPath: "inset(0% 0% 0% 0%)",
        });
        gsap.set(bgRef.current, { opacity: 0.45, scale: 1 });
        gsap.set(stackRef.current, { opacity: 0.2, y: -36 });
        gsap.set(finalRef.current, { opacity: 1, y: 0 });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="built-not-born"
      ref={sectionRef}
      aria-label="ZealGym Philosophy — Built Not Born"
      className="relative h-[100svh] w-full overflow-hidden bg-[#080808] lg:h-screen"
    >
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden px-4 sm:px-8"
      >
        {/* Background Gym Photography Revealed Behind Typography */}
        <div
          ref={bgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          <Image
            src="/images/typography-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/45 to-[#080808]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#080808_95%)]" />
        </div>

        {/* Accessible Text for Screen Readers */}
        <h2 className="visually-hidden">
          Built Not Born. Greatness is earned. Every single day.
        </h2>

        {/* Layer 1: Giant Outlined -> Solid Typography Stack */}
        <div
          ref={stackRef}
          aria-hidden="true"
          className="relative z-10 flex w-full max-w-[1400px] flex-col items-center justify-center text-center leading-[0.82] tracking-[-0.03em] will-change-transform"
        >
          <div
            ref={wordBuiltRef}
            className="font-display text-[clamp(5.2rem,20vw,17.5rem)] font-extrabold uppercase will-change-transform"
          >
            <SplitOutlineWord
              word="BUILT"
              charClass="built-char"
              fillClass="built-fill"
            />
          </div>

          <div
            ref={wordNotRef}
            className="font-display my-1 text-[clamp(4.4rem,15vw,13rem)] font-extrabold uppercase sm:my-2"
          >
            <SplitOutlineWord
              word="NOT"
              charClass="not-char"
              fillClass="not-fill"
              accent
            />
          </div>

          <div
            ref={wordBornRef}
            className="font-display text-[clamp(5.2rem,20vw,17.5rem)] font-extrabold uppercase"
          >
            <SplitOutlineWord
              word="BORN."
              charClass="born-char"
              fillClass="born-fill"
            />
          </div>
        </div>

        {/* Layer 2: Final Manifesto Reveal */}
        <div
          ref={finalRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center will-change-transform"
        >
          <p className="font-mono-tech mb-5 text-[0.68rem] tracking-[0.38em] text-accent uppercase sm:text-xs">
            ZEALGYM MANIFESTO
          </p>
          <p className="font-display max-w-5xl text-[clamp(2.85rem,7.5vw,7.4rem)] font-extrabold leading-[0.9] tracking-[-0.02em] text-white uppercase">
            GREATNESS IS EARNED.
            <span className="mt-2 block text-accent">
              EVERY SINGLE DAY.
            </span>
          </p>
          <div className="mt-8 h-[1px] w-28 bg-white/30" aria-hidden="true" />
        </div>

        {/* Minimalist Bottom Scroll Progression Bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-30 h-[2px] bg-white/10"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-accent"
          />
        </div>
      </div>
    </section>
  );
}
