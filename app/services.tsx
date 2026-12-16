import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const steps = [
  {
    number: "01",
    title: "Tell us your goals",
    description: "Trusted by travelers looking for more than ordinary vacations.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 text-white"
      >
        {/* Stairs */}
        <path d="M4 40h8v-8h8v-8h8v-8h8" />
        <path d="M4 40h40" />
        {/* Person climbing */}
        <circle cx="23" cy="15" r="2.5" />
        <path d="M23 17.5v7l-4 4" />
        <path d="M23 21l5 2 3-3" />
        <path d="M23 24.5l4 5.5" />
        {/* Flag */}
        <path d="M35 10v16" />
        <path d="M35 10h6l-2 3 2 3h-6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Get curated matches",
    description: "We recommend retreats and stays that fit.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 text-white"
      >
        {/* Puzzle Pieces */}
        <path d="M14 16h6a2.5 2.5 0 115 0h4v5a2.5 2.5 0 110 5v5h-5a2.5 2.5 0 11-5 0h-5v-5a2.5 2.5 0 100-5v-5z" />
        <path d="M10 22c0-1.5 1.2-2.7 2.7-2.7h1.3v-3.6c0-.9.7-1.7 1.7-1.7h5.8" />
        <path d="M27 32.5h4.5c.9 0 1.7-.7 1.7-1.7v-5.8" />
        <circle cx="15" cy="13" r="2" />
        <circle cx="33" cy="24" r="2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Customize your package",
    description: "Add transfers, spa, and extras in one checkout.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 text-white"
      >
        {/* Browser / Package Card */}
        <rect x="9" y="10" width="28" height="24" rx="3" />
        <line x1="9" y1="16" x2="37" y2="16" />
        <circle cx="13" cy="13" r="1" fill="currentColor" />
        <circle cx="16.5" cy="13" r="1" fill="currentColor" />
        <circle cx="20" cy="13" r="1" fill="currentColor" />
        {/* Sliders */}
        <line x1="14" y1="22" x2="28" y2="22" />
        <circle cx="18" cy="22" r="2" fill="#0d1d21" />
        <line x1="14" y1="28" x2="25" y2="28" />
        <circle cx="21" cy="28" r="2" fill="#0d1d21" />
        {/* Cursor */}
        <path d="M29 26l8 4-3.5 1.5L32 35z" fill="#0d1d21" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Travel & track progress",
    description: "Use Emerald Journal to reflect and rebook.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 text-white"
      >
        {/* Airplane */}
        <path d="M12 26l24-10-6 16-5-6-6 5 1-7z" />
        <path d="M16 18l6 8" />
        {/* Clouds / motion lines */}
        <path d="M8 20h5" />
        <path d="M10 32h6" />
        <path d="M26 36h8" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <section className={`${jakarta.className} w-full bg-[#0d1d21] text-white`}>
      <div className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12 py-16 md:py-24">
        
        {/* Top Split Header */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start md:gap-8 mb-16 md:mb-24">
          <div className="md:col-span-6">
            <h2 className="text-[40px] sm:text-[54px] md:text-[66px] lg:text-[76px] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              How Emerald Works
            </h2>
          </div>
          <div className="md:col-span-6 lg:col-span-5 lg:col-start-8 pt-1 md:pt-3">
            <p className="max-w-[440px] text-[16px] sm:text-[18px] leading-[1.35] text-white/55">
              Browse certified experts with verified credentials and guest
              testimonials.
            </p>
          </div>
        </div>

        {/* 4-Column Steps */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col justify-between min-h-[280px] sm:min-h-[320px]"
            >
              {/* Top: Icon + Step Number */}
              <div className="flex items-start gap-3">
                <div className="shrink-0">{step.icon}</div>
                <span className="mt-1 text-[12px] font-medium tracking-tight text-white/55">
                  {step.number}
                </span>
              </div>

              {/* Bottom: Title + Description */}
              <div className="mt-16 lg:mt-28">
                <h3 className="text-[17px] sm:text-[18px] font-semibold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[260px] text-[14.5px] sm:text-[15px] leading-[1.4] text-white/55">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}