import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function HomePage() {
  return (
    <main
      className={`${jakarta.className} relative min-h-screen w-full overflow-hidden bg-[#1a1612] text-white select-none`}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-100"
        style={{
          backgroundImage:
            "url('/img/urbania.png')",
        }}
        aria-hidden="true"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0f1c26]/40 via-transparent to-[#3a2611]/50 mix-blend-multiply"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 bg-black/15"
        aria-hidden="true"
      />

      {/* Navigation */}
      {/* <Navbar /> */}

      {/* Hero Section */}
      <section className="relative z-10 flex min-h-[calc(100vh-68px)] flex-col items-center justify-center px-4 pb-24 pt-12 text-center">

        {/* Main Heading */}
        <h1 className="text-[96px] sm:text-[150px] md:text-[210px] lg:text-[260px] font-medium leading-[0.88] tracking-[-0.04em] text-white drop-shadow-sm">
          Emerald
        </h1>

        {/* Subtitle */}
        <p className="mt-5 max-w-[540px] text-[18px] sm:text-[22px] md:text-[25px] font-medium leading-[1.28] tracking-[-0.015em] text-white drop-shadow">
          Travel beyond ordinary. Experience premium
          <br className="hidden sm:inline" />
          journeys with comfort, luxury and freedom.
        </p>

        {/* Explore Button */}
        <a
          href="/#fleet"
          className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[14px] sm:text-[15px] font-semibold tracking-tight text-[#121212] shadow-lg transition-all duration-300 hover:bg-neutral-100 hover:scale-[1.03] active:scale-[0.98]"
        >
          <span>Explore Our Fleet</span>

          <svg
            viewBox="0 0 12 12"
            className="h-3 w-3 fill-current text-[#121212] transition-transform duration-300 group-hover:translate-x-0.5"
          >
            <path d="M2 1.5C2 1.22386 2.22386 1 2.5 1H9.5C9.77614 1 10 1.22386 10 1.5V10.5C10 10.8978 9.55228 11.1472 9.21693 10.9438L6 9.02679L2.78307 10.9438C2.44772 11.1472 2 10.8978 2 10.5V1.5Z" />
          </svg>
        </a>

        {/* Bottom Caption */}
        <div className="absolute bottom-8 left-0 right-0 flex flex-col sm:flex-row items-center justify-between gap-3 px-8 sm:px-12 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/70">
          <span>Premium Travel Experience</span>
          <span>Discover More · Travel Better</span>
        </div>

      </section>
    </main>
  );
}
