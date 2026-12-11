import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import MemberRequestForm from "@/components/MemberRequestForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Online Registration | ZEALGYM Central Bengaluru",
  description:
    "Apply for membership or book a free trial online at ZEALGYM, Central Bengaluru.",
};

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#080808] pt-28 pb-20 sm:pt-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 border-b border-white/10 pb-8">
            <p className="font-mono-tech text-xs tracking-[0.28em] text-accent uppercase">
              Online Registration
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.9] tracking-[-0.02em] text-white uppercase">
              JOIN <span className="text-accent">ZEALGYM</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              Submit your membership application or book a free trial session at
              our 8,000 sq. ft. studio in Central Bengaluru.
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <MemberRequestForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
