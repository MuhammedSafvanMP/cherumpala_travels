

"use client";

import React, { useEffect, useState } from "react";

const navLinks = [
  { name: "Fleet", href: "/#fleet" },
  { name: "About", href: "/#about" },
  { name: "Routes", href: "/#routes" },
  { name: "Services", href: "/#services" },
];

export default function NavPage() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("fleet");
  const [menuOpen, setMenuOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ["fleet", "about", "routes", "services"];

      for (const id of [...sections].reverse()) {
        const element = document.getElementById(id);

        if (element && element.getBoundingClientRect().top <= 160) {
          setActive(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-200 ${
        menuOpen
          ? "bg-[#101713] border-none"
          : scrolled
          ? "bg-[#101713]/75 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/10"
          : "bg-transparent border-b border-white/20"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full items-center justify-between">
        {/* Logo */}
        <div className="flex h-full items-center border-r border-white/15 px-6 sm:px-10 md:px-12">
          <a href="/" className="flex items-center gap-2.5 group">
            {/* <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-white transition-transform duration-300 group-hover:rotate-90"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <line x1="12" y1="2" x2="12" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
              <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
            </svg> */}

            <span className="text-[20px] font-semibold tracking-tight text-white">
               Emerald Travels
            </span>
          </a>
        </div>

        <div className="hidden md:block flex-1" />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex h-full items-center gap-9 px-8">
          {navLinks.map((link) => {
            const id = link.href.split("#")[1];

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActive(id);
                  setMenuOpen(false);
                }}
                className={`relative text-[14px] font-medium transition-colors duration-200 ${
                  active === id
                    ? "text-[#65D68A]"
                    : "text-white/85 hover:text-[#65D68A]"
                }`}
              >
                {link.name}

                <span
                  className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-[#65D68A] transition-all duration-200 ${
                    active === id ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Contact Button */}
        <div className="hidden md:flex h-full items-center border-l border-white/15 px-6 sm:px-10 md:px-12">
          <a
            href="#contacts"
            className="rounded-full bg-[#65D68A] px-6 py-3 text-[13px] font-semibold text-[#102016] transition-all duration-200 hover:bg-white hover:scale-105"
          >
            Book Now 
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex md:hidden h-full w-[76px] items-center justify-center  text-white"
        >
          <div className="relative h-5 w-6 flex items-center justify-center">
            <span
              className={`absolute h-[2px] bg-white rounded-full transition-all duration-200 ease-out ${
                menuOpen
                  ? "w-5 rotate-45"
                  : "w-5 -translate-y-[5px] translate-x-0"
              }`}
            />
            <span
              className={`absolute h-[2px] bg-white rounded-full transition-all duration-200 ease-out ${
                menuOpen
                  ? "w-5 -rotate-45"
                  : "w-3 translate-y-[5px] translate-x-[4px]"
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Navigation Fullscreen Overlay */}
      <div
        className={`md:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 bg-[#101713] transition-[opacity,transform] duration-200 ease-out will-change-transform ${
          menuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-12 pb-10 overflow-y-auto">
          <nav className="flex flex-col gap-7">
            {navLinks.map((link) => {
              const id = link.href.split("#")[1];

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActive(id);
                    setMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 text-[42px] font-semibold tracking-tight leading-none ${
                    active === id ? "text-[#65D68A]" : "text-white"
                  }`}
                >
                  <span className="text-[#6b7280] font-normal text-[38px]">
                    +
                  </span>
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="pt-8">
            <a
              href="/#contacts"
              onClick={() => setMenuOpen(false)}
              className="block w-full rounded-full bg-[#65D68A] px-6 py-4 text-center font-semibold text-[#101713]"
            >
              Book Now 
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}