import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function AboutPage() {
  return (
    <section className={`${jakarta.className} w-full bg-[#0e1d21] text-white`}>
      {/* Top Header Area */}
      <div className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-6 pb-12 pt-8 md:grid-cols-12 md:gap-8 md:pb-16 md:pt-10">
          {/* Left Label: * About Us */}
          <div className="md:col-span-3 flex items-start">
            <div className="flex items-center gap-2.5 text-white">
            
              <span className="text-[15px] font-medium tracking-tight text-white/95">
                About Us
              </span>
            </div>
          </div>

          {/* Center-Right Display Heading */}
          <div className="md:col-span-9">
            <h2 className="max-w-[820px] text-[38px] sm:text-[54px] md:text-[66px] lg:text-[76px] font-semibold leading-[1.03] tracking-[-0.03em] text-white">
              Not just trips experiences that nurture body and soul
            </h2>
          </div>
        </div>
      </div>

      {/* Main Content Split: Image Left, Info Right */}
      <div className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12 pb-16 md:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
          
          {/* Left Column: Large Landscape Image */}
          <div className="lg:col-span-6 relative w-full overflow-hidden min-h-[380px] sm:min-h-[500px] lg:min-h-[720px]">
            <img
              src="/img/urbania_2.jpg"
              alt="Sunset over misty forested mountain ridges"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="lazy"
            />
            {/* Soft warm ambient gradient to match the hazy sunset aesthetic */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2c1d12]/30 via-transparent to-[#f5c6b3]/15 pointer-events-none" />
          </div>

          {/* Right Column: Description, Stats & Trusted Logos */}
          <div className="lg:col-span-6 flex flex-col justify-between pt-1 lg:pt-2 lg:pl-2">
            
            {/* Top Block: Paragraph + Stats */}
            <div>
              {/* Lead Paragraph (Indented slightly on desktop like the screenshot) */}
              <p className="max-w-[640px] text-[20px] sm:text-[24px] lg:text-[26px] font-medium leading-[1.28] tracking-[-0.015em] text-white md:ml-8">
                Emerald Travel is a premium wellness travel marketplace that blends
                the ease of booking with the feel of an editorial magazine.
                Discover curated programs, match them with exceptional stays,
                and book seamlessly.
              </p>

              {/* Stats Grid */}
              <div className="mt-12 sm:mt-14 grid grid-cols-2 gap-8 md:ml-2 max-w-[560px]">
                {/* Stat 1 */}
                <div>
                  <div className="text-[44px] sm:text-[52px] font-medium leading-none tracking-[-0.03em] text-white">
                    100+
                  </div>
                  <p className="mt-3 text-[15px] sm:text-[16px] font-medium leading-[1.3] text-white/90">
                    Total countries
                    <br />
                    travelled
                  </p>
                </div>

                {/* Stat 2 */}
                <div>
                  <div className="text-[44px] sm:text-[52px] font-medium leading-none tracking-[-0.03em] text-white">
                    1472+
                  </div>
                  <p className="mt-3 text-[15px] sm:text-[16px] font-medium leading-[1.3] text-white/90">
                    Total retreats
                    <br />
                    attended
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Block: Trusted By + Press Logos */}
            <div className="mt-16 lg:mt-24 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="max-w-[240px] text-[14px] sm:text-[15px] font-normal leading-[1.35] text-white/55">
                Trusted by travelers looking for more than ordinary vacations.
              </p>

              <div className="flex flex-wrap items-center gap-8 sm:gap-10 text-white/90">
                {/* yoga logo text */}
                <span className="font-serif text-[20px] tracking-tight text-white/75">
                  yoga
                </span>

                {/* lonely planet badge */}
                <span className="inline-flex items-center justify-center rounded-full border border-white/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-tight text-white">
                  lonely planet
                </span>

                {/* abc NEWS logo */}
                <span className="inline-flex items-center gap-1 text-[15px] font-bold tracking-tight text-white">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#0e1d21] text-[10px] font-extrabold">
                    abc
                  </span>
                  <span className="font-semibold tracking-wider text-[13px]">
                    NEWS
                  </span>
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}