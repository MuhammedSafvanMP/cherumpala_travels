import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const retreats = [
  {
    title: "Urabania",
    countries: "/ 78+ Countries",
    image:
      "/img/urbania_3.jpeg",
    alt: "Desert canyon landscape with warm sand dunes",
  },
  {
    title: "Urabania",
    countries: "/ 89+ Countries",
    image:
      "/img/urabania_1.jpg",
    alt: "Man meditating in dark studio",
  },
  {
    title: "Urabania",
    countries: "/ 56+ Countries",
    image:
      "/img/urbania_2.jpg",
    alt: "Green detox juice with lime and mint",
  },
];

export default function FleetPage() {
  return (
    <section className={`${jakarta.className} w-full bg-[#0d1e24] text-white`}>
      {/* Top Header Area */}
      <div className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-8 pb-14 pt-10 md:grid-cols-12 md:pb-20 md:pt-12">
          
          {/* Left Label: * Retreats */}
          <div className="md:col-span-3 flex items-start">
            <div className="flex items-center gap-2.5 text-white">
             
              <span className="text-[15px] font-medium tracking-tight text-white/90">
                Fleet
              </span>
            </div>
          </div>

          {/* Center-Right Display Heading */}
          <div className="md:col-span-9 lg:col-span-8">
            <h2 className="max-w-[760px] text-[38px] sm:text-[54px] md:text-[66px] lg:text-[76px] font-semibold leading-[1.04] tracking-[-0.03em] text-white">
              We&apos;ve vetted retreats in more than 100 countries See for
              yourself
            </h2>
          </div>
        </div>
      </div>

      {/* Full-width Hairline Divider */}
      <div className="w-full border-t border-white/10" />

      {/* 3-Column Cards Grid with Vertical Dividers */}
      <div className="mx-auto max-w-[1920px]">
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-white/10">
          {retreats.map((item, idx) => (
            <div
              key={item.title}
              className={`px-6 sm:px-8 lg:px-12 pt-9 pb-10 ${
                idx !== 0 ? "border-t md:border-t-0 md:border-l border-white/10" : ""
              }`}
            >
              {/* Card Header Row */}
              <div className="mb-5 flex items-baseline justify-between gap-4">
                <h3 className="text-[17px] sm:text-[18px] font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <span className="text-[14px] sm:text-[15px] font-normal text-white/55 whitespace-nowrap">
                  {item.countries}
                </span>
              </div>

              {/* Portrait/Tall Image Container */}
              <a
                href={`#${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="group relative block aspect-[4/5] sm:aspect-[0.86] w-full overflow-hidden bg-white/5"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                {/* Subtle dark gradient on hover for depth */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}