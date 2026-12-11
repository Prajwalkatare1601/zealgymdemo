"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, MapPin, Pause, Play } from "lucide-react";

const HEADLINE_LINES = [
  ["TRAIN", "HARD."],
  ["STAY", "STRONG."],
  ["BE", "UNSTOPPABLE."],
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoWrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const scrollLineRef = useRef<HTMLSpanElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute("autoplay");
      setIsPlaying(false);
    }

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (!videoRef.current) return;
      if (e.matches) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };

    reducedMotion.addEventListener("change", handleMotionChange);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Staggered headline word reveal
        gsap.from(".hero-word", {
          yPercent: 110,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power4.out",
          clearProps: "transform",
        });

        gsap.from(".hero-fade", {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.25,
          ease: "power3.out",
          clearProps: "transform",
        });

        // Subtle continuous cinematic zoom in & out on background video
        if (videoWrapRef.current) {
          gsap.fromTo(
            videoWrapRef.current,
            { scale: 1.0 },
            {
              scale: 1.075,
              duration: 12,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }
          );
        }

        // Scroll indicator line pulse
        if (scrollLineRef.current) {
          gsap.fromTo(
            scrollLineRef.current,
            { scaleY: 0, transformOrigin: "top center", opacity: 0.2 },
            {
              scaleY: 1,
              opacity: 1,
              duration: 1.35,
              repeat: -1,
              yoyo: true,
              ease: "power2.inOut",
            }
          );
        }
      });
    }, sectionRef);

    return () => {
      reducedMotion.removeEventListener("change", handleMotionChange);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="ZEALGYM Hero"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#080808] lg:h-[100vh]"
    >
      {/* Full-Bleed Edge-to-Edge Background Video */}
      {/* TEMPORARY STOCK HERO VIDEO PLACEHOLDER: Replace public/videos/guha-hero.{mp4,webm} — see public/videos/README.md */}
      <div
        ref={videoWrapRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover object-center brightness-[0.95] contrast-[1.06]"
          width={1280}
          height={720}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-poster.webp"
          aria-hidden="true"
          role="none"
        >
          <source src="/videos/guha-hero.webm" type="video/webm" />
          <source src="/videos/guha-hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Multi-Layer Cinematic Readability Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-[#080808]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#080808]/82 via-[#080808]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_70%_35%,transparent_15%,rgba(8,8,8,0.68)_88%)]"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-end px-5 pt-28 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-16">
        <div className="max-w-5xl">
          {/* Small Label */}
          <div className="hero-fade mb-5 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-8 bg-accent"
            />
            <p className="font-mono-tech text-[0.7rem] font-medium tracking-[0.32em] text-accent uppercase sm:text-xs">
              ZEALGYM | BENGALURU
            </p>
          </div>

          {/* Giant Condensed Staggered Headline */}
          <h1 className="font-display text-[clamp(3.35rem,9.2vw,8.75rem)] font-extrabold leading-[0.86] tracking-[-0.025em] text-white uppercase">
            {HEADLINE_LINES.map((line, lineIdx) => (
              <span key={lineIdx} className="block overflow-hidden pb-1">
                {line.map((word, wordIdx) => {
                  const isAccent = word === "UNSTOPPABLE.";
                  return (
                    <span
                      key={word}
                      className={`hero-word inline-block ${
                        wordIdx < line.length - 1 ? "mr-[0.22em]" : ""
                      } ${isAccent ? "text-accent" : "text-white"}`}
                    >
                      {word}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          {/* Supporting Text & Dual CTAs */}
          <div className="hero-fade mt-7 flex flex-col gap-7 lg:mt-9 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-md text-base leading-relaxed text-[#D4D4D4] sm:text-lg">
              Your strength. Your journey. Your transformation.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#memberships"
                data-magnetic="true"
                className="group inline-flex min-h-12 items-center gap-2.5 bg-accent px-7 py-3.5 text-xs font-bold tracking-[0.2em] text-accent-ink uppercase transition-all duration-300 hover:bg-white"
              >
                <span>Explore Memberships</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href="#contact"
                data-magnetic="true"
                className="btn-wipe group inline-flex min-h-12 items-center gap-2.5 border border-white/30 bg-[#080808]/60 px-7 py-3.5 text-xs font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm transition-colors duration-300 hover:border-accent hover:text-accent-ink"
              >
                <MapPin aria-hidden="true" className="h-4 w-4" />
                <span>Visit Our Gym</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Utility Strip: Scroll Indicator & Film Playback Toggle */}
        <div className="mt-10 flex items-center justify-between gap-3 border-t border-white/10 pt-5 lg:mt-12">
          <a
            href="#built-not-born"
            className="group inline-flex min-w-0 items-center gap-3 text-xs tracking-[0.18em] text-[#A0A0A0] uppercase transition-colors hover:text-white sm:gap-4 sm:tracking-[0.24em]"
          >
            <span
              aria-hidden="true"
              className="relative flex h-8 w-5 shrink-0 items-start justify-center rounded-full border border-white/30 p-1 sm:h-9"
            >
              <span
                ref={scrollLineRef}
                className="block h-3.5 w-[2px] bg-accent"
              />
            </span>
            <span className="font-mono-tech truncate text-[0.6rem] sm:text-[0.68rem]">
              Scroll to explore
            </span>
          </a>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={
              isPlaying ? "Pause background video" : "Play background video"
            }
            className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap border border-white/15 bg-[#080808]/65 px-3 py-2 font-mono-tech text-[0.6rem] tracking-[0.16em] text-[#A0A0A0] uppercase backdrop-blur-sm transition-colors hover:border-accent hover:text-white sm:px-3.5 sm:text-[0.65rem]"
          >
            {isPlaying ? (
              <>
                <Pause aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                <span>Pause Reel</span>
              </>
            ) : (
              <>
                <Play aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                <span>Play Reel</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
