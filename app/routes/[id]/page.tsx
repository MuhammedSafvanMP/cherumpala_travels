"use client";

import React, { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const schedule = [
  { day: "Day 1", activity: "Arrival in Casablanca or Marrakech" },
  { day: "Day 2", activity: "Marrakech Guided Tour" },
  { day: "Day 3", activity: "Marrakech Free Day" },
  { day: "Day 4", activity: "Marrakech To Essaouira" },
  { day: "Day 5", activity: "Essaouira back to Marrakech" },
  { day: "Day 6", activity: "Marrakech To Dades Valley via Kasbah Ait Benhaddou" },
  { day: "Day 7-8", activity: "Dades Valley To Sahara Desert" },
  { day: "Day 9-10", activity: "Sahara Desert To Fes" },
  { day: "Day 11-12", activity: "Fes to Chefchaouen" },
  { day: "Day 13", activity: "Chefchaouen at leisure" },
  { day: "Day 14", activity: "Travel to Casablanca" },
  { day: "Day 15", activity: "Transfer to the airport at your flight time." },
];

const includedLeft = [
  { label: "14 Nights Accommodation", icon: "calendar" },
  { label: "15 daily delicious and nutritious meals", icon: "chef" },
  { label: "Water, tea, coffee served throughout the day", icon: "coffee" },
  { label: "Daily meditation classes", icon: "heart" },
  { label: "Specialized workshops", icon: "workshop" },
];

const includedRight = [
  { label: "Three integration sessions during the retreat", icon: "lotus" },
  { label: "Optional sessions with ancestral tools", icon: "puzzle" },
  { label: "Post retreat online integration", icon: "calendar" },
  { label: "Pre and post retreat support from our team", icon: "heart" },
  { label: "Wifi connection", icon: "wifi" },
];

const mealsProvided = ["Breakfast", "Lunch", "Dinner", "Snacks"];
const dietsCatered = ["Egg-free", "Gluten Free", "Vegan", "Vegetarian"];

const foodGallery = [
  "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop",
];

const relatedRetreats = [
  {
    title: "Ootty",
    price: "$3,829",
    location: "Marrakesh, Marrakesh-Safi, Morocco",
    date: "April 12 - 20, 2026 (8 days, 7 nights)",
    guests: "6 guests",
    trust: "Trusted by 412+ clients worldwide",
    image:
      "/img/ooty.jpg",
  },
  {
    title: "Mysore",
    price: "$1,294",
    location: "Portugal",
    date: "Feb 06 - 14, 2026 (8 days, 7 nights)",
    guests: "12 guests",
    trust: "Trusted by 112+ clients worldwide",
    image:
      "/img/mysoor.jpg",
  },
];

function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/70">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={className}
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}

function MiniIcon({ type }: { type: string }) {
  return (
    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-white/45">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-4.5 w-4.5"
      >
        {type === "calendar" && (
          <>
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <line x1="16" y1="3" x2="16" y2="7" />
            <line x1="8" y1="3" x2="8" y2="7" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </>
        )}
        {type === "chef" && (
          <path d="M6 13.87A4 4 0 017.5 6a4 4 0 017 0A4 4 0 0118 13.87V20H6v-6.13z" />
        )}
        {type === "coffee" && (
          <>
            <path d="M18 8h1a4 4 0 010 8h-1" />
            <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
            <line x1="6" y1="2" x2="6" y2="4" />
            <line x1="10" y1="2" x2="10" y2="4" />
          </>
        )}
        {type === "heart" && (
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        )}
        {type === "workshop" && (
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        )}
        {type === "lotus" && (
          <path d="M12 3c-2 3-2 6 0 9 2-3 2-6 0-9zm-6 5c1 3 3 5 6 5-1-3-3-5-6-5zm12 0c-3 0-5 2-6 5 3 0 5-2 6-5z" />
        )}
        {type === "puzzle" && (
          <path d="M19 10V7a2 2 0 00-2-2h-3a2 2 0 10-4 0H7a2 2 0 00-2 2v3a2 2 0 100 4v3a2 2 0 002 2h3a2 2 0 104 0h3a2 2 0 002-2v-3a2 2 0 100-4z" />
        )}
        {type === "wifi" && (
          <>
            <path d="M5 12.55a11 11 0 0114.08 0" />
            <path d="M1.42 9a16 16 0 0121.16 0" />
            <path d="M8.53 16.11a6 6 0 016.95 0" />
            <circle cx="12" cy="20" r="1" fill="currentColor" />
          </>
        )}
      </svg>
    </span>
  );
}

export default function RoutesDetailsPage() {
  const [activeSection, setActiveSection] = useState("about");

  return (
    <div className={`${jakarta.className} mt-18 min-h-screen w-full bg-[#0d1e24] text-white selection:bg-white selection:text-[#0d1e24]`}>
      {/* ================= HERO / BREADCRUMB / MOSAIC GALLERY ================= */}
      <section className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12 pt-8 sm:pt-12 pb-14">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[13px] sm:text-[14px]">
          <a href="/" className="text-white/50 hover:text-white transition-colors">
            Home
          </a>
       
        </nav>

        {/* Main Title */}
        <h1 className="mt-4 max-w-[1400px] text-[32px] sm:text-[48px] md:text-[62px] lg:text-[72px] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
        Mysore
        </h1>

        {/* Asymmetric 4-Image Mosaic */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {/* Left Large Tall Image */}
          <div className="lg:col-span-7 relative overflow-hidden min-h-[340px] sm:min-h-[520px] lg:min-h-[680px] bg-white/5">
            <img
              src="/img/mysoor.jpg"
              alt="Moroccan dome architecture"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          {/* Right Stacked Mosaic (1 Wide Top + 2 Square Bottom) */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5 lg:gap-6">
            {/* Top Wide Image */}
            <div className="relative w-full flex-1 min-h-[180px] sm:min-h-[280px] overflow-hidden bg-white/5">
              <img
                src="/img/munnar.jpg"
                alt="Moroccan pillars hall"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            {/* Bottom 2-Column Grid */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:gap-6 flex-1 min-h-[180px] sm:min-h-[280px]">
              <div className="relative overflow-hidden bg-white/5">
                <img
                  src="/img/alappuzha.jpg"
                  alt="Blue street in Chefchaouen"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="relative overflow-hidden bg-white/5">
                <img
                  src="/img/wayanad.jpg"
                  alt="Coastal sunset city"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN BODY + STICKY SIDEBAR ================= */}
      <section className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* LEFT COLUMN: Editorial Sections (8 cols) */}
          <div className="lg:col-span-8 space-y-16 sm:space-y-20">
            
            {/* 1. About Retreats + What's Included + Special */}
            <div id="about" className="scroll-mt-10">
              <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-white">
               Popular Routes
              </h2>
              <p className="mt-4 max-w-[820px] text-[15px] sm:text-[16.5px] leading-[1.45] text-white/60">
                Calling all photographers, this retreat will give plenty of
                opportunity for landscape, street, still life, and wildlife, and
                so much more. It&apos;s an opportunity to make memories that are
                life lasting.
                <br />
                Please join me on this magical photography adventure through
                Morocco.
              </p>

              {/* What's Included In This Package */}
              <div className="mt-14">
                <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-white">
                  What&apos;s Included In This Package
                </h3>

                {/* Top border + 2-column grid with center divider */}
                <div className="mt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-2">
                  {/* Left list */}
                  <div className="py-6 md:pr-8 space-y-4 md:border-r border-white/10">
                    {includedLeft.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 text-[15px] sm:text-[16px] font-medium text-white/95"
                      >
                        <MiniIcon type={item.icon} />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Right list */}
                  <div className="py-6 md:pl-8 space-y-4 border-t md:border-t-0 border-white/10">
                    {includedRight.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 text-[15px] sm:text-[16px] font-medium text-white/95"
                      >
                        <MiniIcon type={item.icon} />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* What Makes This Retreat Special */}
              <div className="mt-14">
                <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-white">
                  What Makes This Retreat Special
                </h3>
                <p className="mt-4 max-w-[640px] text-[15px] sm:text-[16.5px] leading-[1.45] text-white/60">
                  Take this opportunity to grow as a photographer and take time
                  to edit and perfect your photos among like-minded people and
                  peers. Your passionate host is here to guide and encourage
                  along the way.
                </p>
              </div>
            </div>

            {/* 2. Full Program */}
            <div id="program" className="scroll-mt-10 pt-4">
              <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-white">
                Full Program
              </h2>
              <p className="mt-3 max-w-[540px] text-[15px] sm:text-[16px] leading-[1.4] text-white/60">
                Experience the Magic of Morocco: 15-Day Tour of Cities, Culture,
                and Nature and Photography
              </p>

              {/* Sample Daily Schedule */}
              <div className="mt-10">
                <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-white">
                  Sample Daily Schedule
                </h3>

                {/* 3-column bordered schedule grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 border-t border-white/10">
                  {schedule.map((item, idx) => {
                    const isColMiddle = idx % 3 === 1;
                    const isColRight = idx % 3 === 2;
                    return (
                      <div
                        key={item.day}
                        className={`
                          flex flex-col justify-between min-h-[130px] sm:min-h-[150px] py-5 pr-4
                          border-b border-white/10
                          ${isColMiddle ? "sm:border-l sm:pl-6" : ""}
                          ${isColRight ? "sm:border-l sm:pl-6" : ""}
                          ${!isColMiddle && !isColRight ? "sm:pr-6" : ""}
                        `}
                      >
                        <div className="text-[16px] sm:text-[18px] font-semibold text-white">
                          {item.day}
                        </div>
                        <div className="mt-6 text-[14px] sm:text-[15px] leading-[1.35] text-white/55">
                          {item.activity}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Program Footnotes */}
              <div className="mt-10 space-y-4 max-w-[780px] text-[15px] sm:text-[16px] leading-[1.45] text-white/60">
                <p>
                  You can come any time of the year. From May to mid-October you
                  can enjoy the sun the sea and the natural environment between
                  meditation walks and excursions.
                </p>
                <p>
                  The rest of the year you will go to visit Ancient Medieval
                  Villages in the heart of the Maremma between history and
                  nature. You can enjoy the calm and clean air hiking, walking
                  among the olive trees, and having thermal baths.
                </p>
              </div>
            </div>

            {/* 3. Food */}
            <div id="food" className="scroll-mt-10">
              <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-white">
                Food
              </h2>
              <p className="mt-3 max-w-[640px] text-[15px] sm:text-[16.5px] leading-[1.45] text-white/60">
                Moroccan food is rich, diverse, and packed with bold flavors,
                influenced by the country&apos;s varied landscapes, history, and
                cultures.
              </p>

              {/* Meals & Diets 2-col with top border and center divider */}
              <div className="mt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2">
                {/* Meals Provided */}
                <div className="py-7 sm:pr-8 sm:border-r border-white/10">
                  <h3 className="text-[18px] sm:text-[20px] font-semibold text-white">
                    Meals Provided
                  </h3>
                  <ul className="mt-5 space-y-4">
                    {mealsProvided.map((meal) => (
                      <li
                        key={meal}
                        className="flex items-center gap-3 text-[15px] sm:text-[16px] font-medium text-white/90"
                      >
                        <CheckIcon />
                        <span>{meal}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Diets Catered */}
                <div className="py-7 sm:pl-8 border-t sm:border-t-0 border-white/10">
                  <h3 className="text-[18px] sm:text-[20px] font-semibold text-white">
                    Diets Catered
                  </h3>
                  <ul className="mt-5 space-y-4">
                    {dietsCatered.map((diet) => (
                      <li
                        key={diet}
                        className="flex items-center gap-3 text-[15px] sm:text-[16px] font-medium text-white/90"
                      >
                        <CheckIcon />
                        <span>{diet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 4 Food Thumbnails Row */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {foodGallery.map((src, index) => (
                  <div
                    key={index}
                    className="relative aspect-[4/3] overflow-hidden bg-white/5"
                  >
                    <img
                      src={src}
                      alt={`Moroccan food dish ${index + 1}`}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Booking Sidebar (4 cols) */}
          <aside className="lg:col-span-4  lg:sticky lg:top-28 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-2 lg:pl-8">
            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-[22px] sm:text-[26px] font-medium text-white/45">
                from
              </span>
              <span className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-white">
                $5,575
              </span>
            </div>

            {/* Meta Rows */}
            <div className="mt-5 space-y-3.5 text-[14px] sm:text-[15px] text-white/90">
              <div className="flex items-center gap-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-4 w-4 shrink-0 text-white/45"
                >
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
                <span>Province of Grosseto, Tuscany, Italy</span>
              </div>

              <div className="flex items-center gap-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-4 w-4 shrink-0 text-white/45"
                >
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <line x1="16" y1="3" x2="16" y2="7" />
                  <line x1="8" y1="3" x2="8" y2="7" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>
                  March 06 - 20, 2026{" "}
                  <span className="text-white/55">(15 days, 14 nights)</span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-4 w-4 shrink-0 text-white/45"
                >
                  <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="3.2" />
                  <path d="M22 21v-2a4 4 0 00-3-3.87" />
                  <path d="M16 3.13a4 4 0 010 7.75" />
                </svg>
                <span>12 guests</span>
              </div>
            </div>

            {/* Divider */}
            <div className="my-7 border-t border-white/10" />

            {/* Sidebar Section Anchor Links */}
            <nav className="space-y-3.5 text-[16px] sm:text-[17px]">
              {[
                { id: "about", label: "About Retreats" },
                { id: "program", label: "Full Program" },
                { id: "food", label: "Food" },
                { id: "team", label: "Team" },
                { id: "location", label: "Location" },
              ].map((link) => {
                const active = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setActiveSection(link.id)}
                    className={`block transition-colors ${
                      active
                        ? "text-white font-semibold"
                        : "text-white/45 hover:text-white/80 font-medium"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* White Pill CTA */}
            <div className="mt-8">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[14.5px] font-semibold text-[#0d1e24] shadow-md transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Get in touch</span>
                <svg
                  viewBox="0 0 12 12"
                  className="h-3 w-3 fill-current text-[#0d1e24] transition-transform group-hover:translate-x-0.5"
                >
                  <path d="M2 1.5C2 1.22386 2.22386 1 2.5 1H9.5C9.77614 1 10 1.22386 10 1.5V10.5C10 10.8978 9.55228 11.1472 9.21693 10.9438L6 9.02679L2.78307 10.9438C2.44772 11.1472 2 10.8978 2 10.5V1.5Z" />
                </svg>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* ================= YOU MAY ALSO LIKE ================= */}
      <section className="w-full border-t border-white/10">
        {/* Header Row */}
        <div className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-6">
              <h2 className="text-[36px] sm:text-[52px] md:text-[64px] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
                You may also like
              </h2>
            </div>

            <div className="md:col-span-4">
              <p className="max-w-[420px] text-[15px] sm:text-[16.5px] leading-[1.35] text-white/55">
                Discover unique locations, engaging activities, and expert-led
                workshops designed to inspire and refresh your spirit.
              </p>
            </div>

            <div className="md:col-span-2 flex md:justify-end">
              <a
                href="#all-retreats"
                className="inline-flex items-center justify-between gap-6 rounded-full bg-[#172c33] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1f3b45]"
              >
                <span>See all</span>
                <svg viewBox="0 0 12 12" className="h-3 w-3 fill-current text-white">
                  <path d="M2 1.5C2 1.22386 2.22386 1 2.5 1H9.5C9.77614 1 10 1.22386 10 1.5V10.5C10 10.8978 9.55228 11.1472 9.21693 10.9438L6 9.02679L2.78307 10.9438C2.44772 11.1472 2 10.8978 2 10.5V1.5Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* 2-Column Related Cards Grid */}
        <div className="mx-auto max-w-[1920px] border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {relatedRetreats.map((item, idx) => (
              <article
                key={item.title}
                className={`grid grid-cols-1 sm:grid-cols-12 gap-6 p-6 sm:p-8 lg:p-11 border-b border-white/10 ${
                  idx === 1 ? "lg:border-l lg:border-white/10" : ""
                }`}
              >
                {/* Left Details */}
                <div className="sm:col-span-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[24px] sm:text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[16px] text-white/60">
                      from{" "}
                      <span className="font-semibold text-white">
                        {item.price}
                      </span>
                    </p>
                  </div>

                  <div className="mt-10 sm:mt-20 space-y-2.5 text-[13.5px] sm:text-[14px]">
                    <div className="flex items-center justify-between">
                      <span className="text-white/90">{item.location}</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        className="h-4 w-4 text-white/35"
                      >
                        <path d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z" />
                        <circle cx="12" cy="11" r="2.2" />
                      </svg>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/90">{item.date}</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        className="h-4 w-4 text-white/35"
                      >
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <line x1="16" y1="3" x2="16" y2="7" />
                        <line x1="8" y1="3" x2="8" y2="7" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/90">{item.guests}</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        className="h-4 w-4 text-white/35"
                      >
                        <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
                        <circle cx="9" cy="7" r="3.2" />
                        <path d="M22 21v-2a4 4 0 00-3-3.87" />
                        <path d="M16 3.13a4 4 0 010 7.75" />
                      </svg>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-white/85">{item.trust}</span>
                      <div className="flex items-center gap-1 text-[#f59e0b]">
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
                    </div>
                  </div>

                  <div className="mt-7">
                    <a
                      href="#explore"
                      className="flex w-full max-w-[300px] items-center justify-between rounded-full bg-[#172c33] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1f3b45]"
                    >
                      <span>Explore Retreat</span>
                      <svg viewBox="0 0 12 12" className="h-3 w-3 fill-current text-white">
                        <path d="M2 1.5C2 1.22386 2.22386 1 2.5 1H9.5C9.77614 1 10 1.22386 10 1.5V10.5C10 10.8978 9.55228 11.1472 9.21693 10.9438L6 9.02679L2.78307 10.9438C2.44772 11.1472 2 10.8978 2 10.5V1.5Z" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Right Image */}
                <div className="sm:col-span-6 relative overflow-hidden min-h-[240px] sm:min-h-[320px] bg-white/5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}