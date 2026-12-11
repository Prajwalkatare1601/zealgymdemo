"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Flame, Ticket, UserCheck } from "lucide-react";
import {
  MEMBERSHIP_PLANS,
  PERSONAL_TRAINING_TIERS,
  SPECIAL_PACKAGES,
} from "@/lib/gym-data";

gsap.registerPlugin(ScrollTrigger);

export default function MembershipSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".plan-item", {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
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

  const handleSelectPlan = (interestLabel: string) => {
    window.dispatchEvent(
      new CustomEvent("guha:select-enquiry", {
        detail: { interest: interestLabel },
      })
    );
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="memberships"
      ref={sectionRef}
      aria-labelledby="memberships-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#151515] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech mb-4 text-xs tracking-[0.28em] text-accent uppercase">
              06 / Memberships &amp; Packages
            </p>
            <h2
              id="memberships-heading"
              className="font-display text-[clamp(3rem,6.5vw,6.2rem)] font-extrabold leading-[0.86] tracking-[-0.025em] text-white uppercase"
            >
              INVEST IN
              <span className="block text-accent">YOUR HEALTH.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              Train inside our 7,700 sq. ft. warehouse facility on Kanakapura
              Main Road with imported equipment and expert trainer support.
            </p>
            <p className="font-mono-tech mt-3 inline-block border border-accent/45 bg-[#080808] px-3 py-1.5 text-[0.65rem] tracking-[0.16em] text-accent uppercase">
              20% Off Annual Membership · First 100 Members · Till Jan 15th, 2027
            </p>
          </div>
        </div>

        {/* 4 Core Membership Tiers */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {MEMBERSHIP_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`plan-item group relative flex flex-col justify-between p-7 transition-colors duration-300 sm:p-8 ${
                plan.featured
                  ? "bg-[#080808] ring-1 ring-accent/60"
                  : "bg-[#080808]/85 hover:bg-[#080808]"
              }`}
            >
              {plan.featured && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-accent"
                />
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech whitespace-nowrap text-xs tracking-[0.2em] text-accent uppercase">
                    {plan.duration}
                  </span>
                  {plan.offerBadge ? (
                    <span className="font-mono-tech shrink-0 whitespace-nowrap bg-accent px-2.5 py-0.5 text-[0.6rem] font-bold tracking-[0.16em] text-accent-ink uppercase">
                      {plan.offerBadge}
                    </span>
                  ) : null}
                </div>

                <h3 className="font-display mt-4 text-4xl font-extrabold tracking-tight text-white uppercase">
                  {plan.tier}
                </h3>

                {/* Pricing */}
                <div className="mt-6 border-y border-white/10 py-5">
                  <div className="flex flex-wrap items-baseline gap-3">
                    {plan.originalPrice && (
                      <span
                        aria-label={`Original price ${plan.originalPrice}`}
                        className="font-display text-2xl font-bold tracking-tight text-[#A0A0A0] line-through decoration-2"
                      >
                        {plan.originalPrice}
                      </span>
                    )}
                    <p
                      className={`font-display text-4xl font-extrabold tracking-tight sm:text-[2.65rem] ${
                        plan.originalPrice ? "text-accent" : "text-white"
                      }`}
                    >
                      {plan.price}
                    </p>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      plan.originalPrice
                        ? "font-medium text-white/90"
                        : "text-[#A0A0A0]"
                    }`}
                  >
                    {plan.billingNote}
                  </p>
                </div>

                {/* Benefits */}
                <ul className="mt-6 space-y-3.5">
                  {plan.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D4]"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectPlan(`Membership: ${plan.tier}`)}
                  data-magnetic="true"
                  className={`group/cta inline-flex min-h-12 w-full items-center justify-between px-6 py-3.5 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 ${
                    plan.featured
                      ? "bg-accent text-accent-ink hover:bg-white"
                      : "btn-wipe border border-white/25 text-white hover:border-accent hover:text-accent-ink"
                  }`}
                >
                  <span>Join Now</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Specialized Coaching, Transformation & Day Pass */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Personal Training Tiers */}
          <article className="plan-item flex flex-col justify-between bg-[#080808] p-7 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5">
                <UserCheck
                  aria-hidden="true"
                  className="h-4 w-4 text-accent"
                />
                <span className="font-mono-tech text-xs tracking-[0.2em] text-accent uppercase">
                  1-on-1 Coaching · Customized Workout &amp; Diet
                </span>
              </div>
              <h3 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
                Personal Training
              </h3>

              <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {PERSONAL_TRAINING_TIERS.map((pt) => (
                  <div
                    key={pt.id}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                  >
                    <span className="text-sm font-semibold text-white">
                      {pt.frequency}
                    </span>
                    <span className="font-display text-2xl font-bold tracking-tight text-accent">
                      {pt.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => handleSelectPlan("Personal Training")}
                data-magnetic="true"
                className="btn-wipe group/cta inline-flex min-h-12 w-full items-center justify-between border border-white/25 px-6 py-3.5 text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors duration-300 hover:border-accent hover:text-accent-ink"
              >
                <span>Enquire for Personal Training</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                />
              </button>
            </div>
          </article>

          {/* Transformation Package */}
          <article className="plan-item flex flex-col justify-between bg-[#080808] p-7 ring-1 ring-white/15 sm:p-8 lg:col-span-3">
            <div>
              <div className="flex items-center gap-2">
                <Flame aria-hidden="true" className="h-4 w-4 text-accent" />
                <span className="font-mono-tech text-xs tracking-[0.2em] text-accent uppercase">
                  {SPECIAL_PACKAGES.transformation.duration}
                </span>
              </div>
              <h3 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white uppercase">
                {SPECIAL_PACKAGES.transformation.title}
              </h3>
              <p className="font-display mt-5 border-y border-white/10 py-4 text-4xl font-extrabold tracking-tight text-accent">
                {SPECIAL_PACKAGES.transformation.price}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                {SPECIAL_PACKAGES.transformation.description}
              </p>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() =>
                  handleSelectPlan("Transformation Package (3 Months)")
                }
                data-magnetic="true"
                className="btn-wipe group/cta inline-flex min-h-12 w-full items-center justify-between border border-white/25 px-5 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors duration-300 hover:border-accent hover:text-accent-ink"
              >
                <span>Start Transformation</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                />
              </button>
            </div>
          </article>

          {/* Day Pass */}
          <article className="plan-item flex flex-col justify-between bg-[#080808] p-7 ring-1 ring-white/15 sm:p-8 lg:col-span-3">
            <div>
              <div className="flex items-center gap-2">
                <Ticket aria-hidden="true" className="h-4 w-4 text-accent" />
                <span className="font-mono-tech text-xs tracking-[0.2em] text-accent uppercase">
                  {SPECIAL_PACKAGES.dayPass.duration}
                </span>
              </div>
              <h3 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white uppercase">
                {SPECIAL_PACKAGES.dayPass.title}
              </h3>
              <p className="font-display mt-5 border-y border-white/10 py-4 text-4xl font-extrabold tracking-tight text-white">
                {SPECIAL_PACKAGES.dayPass.price}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                {SPECIAL_PACKAGES.dayPass.description}
              </p>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => handleSelectPlan("Day Pass (₹449/-)")}
                data-magnetic="true"
                className="btn-wipe group/cta inline-flex min-h-12 w-full items-center justify-between border border-white/25 px-5 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors duration-300 hover:border-accent hover:text-accent-ink"
              >
                <span>Book Day Pass</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
