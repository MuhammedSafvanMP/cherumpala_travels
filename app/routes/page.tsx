import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const featuredRetreats = [
  {
    title: "Munnar",
    price: "$1,000",
    location: "Gura Humorului, Romania",
    date: "Feb 15 - 21, 2026 (7 days, 6 nights)",
    guests: "12 guests",
    trust: "Trusted by 190+ clients worldwide",
    image:
      "/img/munnar.jpg",
    alt: "Snowy castle in the mountains of Romania",
  },
  {
    title: "Alappuzha",
    price: "$1,328",
    location: "Province of Grosseto, Tuscany, Italy",
    date: "Jan 15 - 21, 2026 (7 days, 6 nights)",
    guests: "6 guests",
    trust: "Trusted by 125+ clients worldwide",
    image:
      "/img/alappuzha.jpg",
    alt: "Golden sunset over Tuscan cypress hills",
  },
  {
    title: "Wayanad",
    price: "$5,575",
    location: "Marrakech, Morocco",
    date: "Mar 10 - 18, 2026 (9 days, 8 nights)",
    guests: "8 guests",
    trust: "Trusted by 210+ clients worldwide",
    image:
      "/img/wayanad.jpg",
    alt: "Moroccan architecture dome against blue sky",
  },
  {
    title: "Kozhikode",
    price: "$3,829",
    location: "Merzouga, Sahara Desert, Morocco",
    date: "Apr 04 - 11, 2026 (8 days, 7 nights)",
    guests: "10 guests",
    trust: "Trusted by 160+ clients worldwide",
    image:
      "/img/kozhikode.jpg",
    alt: "Desert mountains and dunes in Morocco",
  },
];

function StarRating() {
  return (
    <div className="flex items-center gap-1 text-[#f59e0b]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-3.5 w-3.5"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function RouteCard({ item }: { item: (typeof featuredRetreats)[number] }) {
  return (
    <article className="group grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-8 p-6 sm:p-8 lg:p-11 items-stretch">
      
      {/* Left Column: Details */}
      <div className="sm:col-span-6 flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className="text-[24px] sm:text-[28px] lg:text-[31px] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
            {item.title}
          </h3>

          {/* Price */}
          <p className="mt-3 text-[16px] sm:text-[17px] text-white/60">
            from{" "}
            <span className="font-semibold text-white">{item.price}</span>
          </p>
        </div>

        {/* Metadata List (pushed down on desktop) */}
        <div className="mt-10 sm:mt-16 lg:mt-24 space-y-2.5">
          {/* Location */}
          <div className="flex items-center justify-between gap-4 text-[13.5px] sm:text-[14px]">
            <span className="text-white/90">{item.location}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-4 w-4 shrink-0 text-white/35"
            >
              <path d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
          </div>

          {/* Date */}
          <div className="flex items-center justify-between gap-4 text-[13.5px] sm:text-[14px]">
            <span className="text-white/90">{item.date}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-4 w-4 shrink-0 text-white/35"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <line x1="16" y1="3" x2="16" y2="7" />
              <line x1="8" y1="3" x2="8" y2="7" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>

          {/* Guests */}
          <div className="flex items-center justify-between gap-4 text-[13.5px] sm:text-[14px]">
            <span className="text-white/90">{item.guests}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-4 w-4 shrink-0 text-white/35"
            >
              <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="3.2" />
              <path d="M22 21v-2a4 4 0 00-3-3.87" />
              <path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
          </div>

          {/* Trust + Stars */}
          <div className="flex items-center justify-between gap-4 pt-1 text-[13.5px] sm:text-[14px]">
            <span className="text-white/85">{item.trust}</span>
            <StarRating />
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-7">
          <a
            href="routes/1"
            className="group/btn flex w-full max-w-[320px] items-center justify-between rounded-full bg-[#172c33] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-[#1f3b45]"
          >
            <span>Explore Retreat</span>
            {/* Small ribbon/bookmark icon */}
            <svg
              viewBox="0 0 12 12"
              className="h-3 w-3 fill-current text-white transition-transform duration-300 group-hover/btn:translate-x-0.5"
            >
              <path d="M2 1.5C2 1.22386 2.22386 1 2.5 1H9.5C9.77614 1 10 1.22386 10 1.5V10.5C10 10.8978 9.55228 11.1472 9.21693 10.9438L6 9.02679L2.78307 10.9438C2.44772 11.1472 2 10.8978 2 10.5V1.5Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Right Column: Image */}
      <div className="sm:col-span-6 relative overflow-hidden bg-white/5 min-h-[260px] sm:min-h-[340px]">
        <img
          src={item.image}
          alt={item.alt}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
      </div>
    </article>
  );
}

export default function RoutesPage() {
  return (
    <section className={`${jakarta.className} w-full bg-[#0d1e24] text-white`}>
      {/* Top Header */}
      <div className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12 pt-12 pb-12 md:pt-16 md:pb-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start md:gap-8">
          <div className="md:col-span-6">
            <h2 className="text-[40px] sm:text-[54px] md:text-[66px] lg:text-[76px] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
             Popular Routes
            </h2>
          </div>
          <div className="md:col-span-6 lg:col-span-5 lg:col-start-8 pt-1 md:pt-3">
            <p className="max-w-[460px] text-[16px] sm:text-[18px] leading-[1.35] text-white/55">
              Discover unique locations, engaging activities, and expert-led
              workshops designed to inspire and refresh your spirit.
            </p>
          </div>
        </div>
      </div>

      {/* 2x2 Bordered Grid */}
      <div className="mx-auto max-w-[1920px] border-t border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {featuredRetreats.map((item, idx) => (
            <div
              key={item.title}
              className={`
                border-b border-white/10
                ${idx % 2 === 1 ? "lg:border-l lg:border-white/10" : ""}
                ${idx >= 2 ? "border-t border-white/10" : ""}
              `}
            >
              <RouteCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}