import { BUSINESS_INFO, NAV_ITEMS } from "@/lib/gym-data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808] pt-20 pb-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Official Logo Lockup + Monumental Brand Wordmark */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech mb-4 text-xs tracking-[0.28em] text-accent uppercase">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="font-display text-[clamp(3.6rem,11vw,10.5rem)] font-extrabold leading-[0.82] tracking-[-0.03em] text-white uppercase">
              ZEAL<span className="text-accent">GYM</span>
            </p>
          </div>
          <div
            aria-label="ZEALGYM official emblem"
            className="flex h-20 w-20 shrink-0 items-center justify-center border border-accent/40 bg-[#080808] font-display text-5xl font-extrabold leading-none text-accent sm:h-24 sm:w-24 sm:text-6xl lg:h-28 lg:w-28 lg:text-7xl"
          >
            Z
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono-tech text-xs tracking-[0.22em] text-white uppercase">
              Location
            </p>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-[#A0A0A0]">
              {BUSINESS_INFO.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs tracking-[0.22em] text-white uppercase">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[#A0A0A0] transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tech text-xs tracking-[0.22em] text-white uppercase">
              Connect &amp; Timings
            </p>
            <p className="mt-3 text-sm text-white">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="transition-colors hover:text-accent"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
            <p className="mt-1 text-sm text-[#A0A0A0]">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {BUSINESS_INFO.instagramHandle}
              </a>
            </p>
            <p className="mt-3 text-xs text-[#A0A0A0]">
              {BUSINESS_INFO.timings.weekdays}
            </p>
            <p className="mt-0.5 text-xs text-[#A0A0A0]">
              {BUSINESS_INFO.timings.sunday}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A0A0A0] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
            reserved.
          </p>
          <p className="font-mono-tech text-[0.65rem] tracking-wider uppercase">
            Coach profiles &amp; stock visuals are placeholders until studio
            shoot.
          </p>
        </div>
      </div>
    </footer>
  );
}
