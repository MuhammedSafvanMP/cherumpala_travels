"use client";

import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function FooterPage() {
  // Location: Gura Humorului / Carpathian Mountains, Romania (matching your Retreat)
  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62651.02061517863!2d76.02719199416669!3d11.06194314876698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64a9be29b058f%3A0x23e371e0d4c30d8e!2sMalappuram%2C%20Keralam!5e0!3m2!1sen!2sin!4v1797420831991!5m2!1sen!2sin";



    const googleMapsLink =
  "https://www.google.com/maps/search/?api=1&query=Zorrow+Tech+IT+Solutions+Pvt+Ltd+Malappuram+Kerala";



  return (
    <footer className={`${jakarta.className} w-full bg-[#0d1e24] text-white`}>
      {/* Top Panoramic Map Area */}
      <div className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12 pt-10 md:pt-14">
        <div className="relative w-full h-[220px] sm:h-[320px] md:h-[400px] overflow-hidden bg-[#13262e] group">
          
          {/* Embedded Google Map with Dark / Satellite Blend */}
          <iframe
            title="Emerald Travels Retreat Location Map"
            src={mapEmbedUrl}
            className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.08] brightness-[0.78] transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-90"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Subtle dark teal vignette to seamlessly blend the map into the page */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1e24]/70 via-transparent to-[#0d1e24]/30" />

          {/* Bottom-left location badge */}
          <a
            href={googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 inline-flex items-center gap-2.5 rounded-full bg-[#0d1e24]/85 backdrop-blur-md border border-white/15 px-4 py-2 text-[13px] sm:text-[14px] font-medium text-white shadow-lg transition-colors hover:bg-[#16303a]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-4 w-4 text-white"
            >
              <path d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
            <span>Zorrow Tech IT Solutions PVT LTD</span>
            <span className="text-white/50 text-xs">↗</span>
          </a>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-12 pt-14 pb-14 md:pt-20 md:pb-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          
          {/* Left: Brand Logo */}
          <div className="md:col-span-5 lg:col-span-5">
            <a href="#" className="inline-flex items-center gap-2.5 group">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 text-white transition-transform duration-500 group-hover:rotate-90"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
              </svg>
              <span className="text-[19px] sm:text-[21px] font-semibold tracking-tight text-white">
                Emerald Travels
              </span>
            </a>
          </div>

          {/* Center: Big + Coaches / + Contacts Links */}
          <div className="md:col-span-4 lg:col-span-4 flex flex-col items-start gap-1">
            <a
              href="#coaches"
              className="group inline-flex items-start text-[32px] sm:text-[40px] md:text-[44px] font-semibold leading-[1.12] tracking-[-0.025em] text-white transition-opacity hover:opacity-85"
            >
              <span className="text-white/40 font-medium mr-0.5 group-hover:text-white/70 transition-colors">
                +
              </span>
              Coaches
            </a>
            <a
              href="#contacts"
              className="group inline-flex items-start text-[32px] sm:text-[40px] md:text-[44px] font-semibold leading-[1.12] tracking-[-0.025em] text-white transition-opacity hover:opacity-85"
            >
              <span className="text-white/40 font-medium mr-0.5 group-hover:text-white/70 transition-colors">
                +
              </span>
              Contacts
            </a>
          </div>

          {/* Right: Phone & Email */}
          <div className="md:col-span-3 lg:col-span-3 md:pt-1">
            <div className="flex flex-col gap-2.5 text-[16px] sm:text-[18px] font-medium tracking-tight text-white">
              <a
                href="tel:+1012345678"
                className="transition-colors hover:text-white/75"
              >
                +1 012 345 678
              </a>
              <a
                href="mailto:emerald-travels@gmail.com"
                className="transition-colors hover:text-white/75"
              >
                Emerald-travels@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Credits Bar */}
      <div className="w-full border-t border-white/10">
        <div className="mx-auto max-w-[1920px]">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center text-[13px] sm:text-[14px] text-white/60">
            
            {/* Left Cell with Right Border Divider */}
            <div className="md:col-span-4 lg:col-span-3 py-5 px-6 sm:px-10 lg:px-12 md:border-r border-white/10">
              <p>©All Rights Reserved. Emerald Travel, 2026</p>
            </div>

            {/* Center Credits */}
            <div className="md:col-span-5 lg:col-span-6 py-5 px-6 sm:px-10 lg:px-12 border-t md:border-t-0 border-white/10">
              <p className="flex items-center gap-1.5">
                <span>Made by</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-3.5 w-3.5 text-white/80 inline"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <line x1="12" y1="2" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                  <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
                </svg>
                <span>Zorrow Tech</span>
              </p>
            </div>

            {/* Right Legal Links */}
            <div className="md:col-span-3 py-5 px-6 sm:px-10 lg:px-12 border-t md:border-t-0 border-white/10 flex flex-wrap items-center md:justify-end gap-6">
              <a
                href="#terms"
                className="transition-colors hover:text-white"
              >
                Terms and Conditions
              </a>
              <a
                href="#privacy"
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </a>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}