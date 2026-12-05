'use client'

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Inter_Tight } from "next/font/google";

const font = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"] });

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },

];

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEntering, setIsEntering] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      setIsEntering(true);
    } else {
      setIsEntering(false);
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`${font.className} sticky top-4 z-50 mx-auto max-w-fit`}
      >
        <nav
          aria-label="Main"
          className="flex h-[58px] items-center rounded-full border border-black/10 bg-white/90 py-[10px] pl-[10px] pr-[10px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur"
        >
          <div className="flex items-center gap-8">
            {/* Logo / name */}
            <Link href="/" className="flex items-center gap-2.5">
              {/* Put your photo at /public/avatar.jpg */}
              <Image
                src="/pfp.jpg"
                alt="yoftahe tadele"
                width={34}
                height={34}
                className="h-[34px] w-[34px] rounded-full object-cover"
              />
              <span className="text-[15px] font-medium leading-[1.02] tracking-[-0.05em] text-black">
                Yoftahe Tadele
              </span>
            </Link>

            {/* Links + CTA */}
            <div className="flex items-center gap-5">
              <ul className="hidden items-center gap-5 sm:flex">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-black/90 transition-colors hover:text-black/60"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className="hidden sm:flex rounded-full border border-black/[0.06] bg-[#f4f4f4] px-6 py-[9px] text-[15px] font-medium leading-snug tracking-[-0.01em] text-black shadow-[0_4px_10px_rgba(0,0,0,0.12)] transition-shadow hover:shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
              >
                Contact
              </Link>

              {/* Mobile hamburger toggle */}
              <button
                type="button"
                className="md:hidden flex items-center justify-center p-2 text-black focus:outline-none"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-expanded={isMobileMenuOpen}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-controls="mobile-menu"
              >
                {isMobileMenuOpen ? (
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="M6 6l12 12" />
                  </svg>
                ) : (
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 12h18" />
                    <path d="M3 6h18" />
                    <path d="M3 18h18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile menu panel */}
      <aside
        id="mobile-menu"
        role="navigation"
        aria-label="Mobile navigation"
        className={`fixed left-0 top-0 z-50 h-screen w-full bg-white overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
          <span className="text-[15px] font-medium leading-[1.02] tracking-[-0.05em] text-black">
            Menu
          </span>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center p-2 text-black focus:outline-none"
            aria-label="Close menu"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="px-6 py-6">
          <ul className="flex flex-col gap-1">
            {links.map((l, index) => (
              <li
                key={l.label}
                className={`transition-all duration-300 ease-out ${
                  isEntering ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <Link
                  href={l.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-3 rounded-lg text-[16px] font-medium leading-snug tracking-[-0.01em] text-black hover:bg-[#f4f4f4] transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="px-6 py-6">
          <Link
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block rounded-full border border-black/[0.06] bg-[#f4f4f4] px-6 py-[9px] text-center text-[15px] font-medium leading-snug tracking-[-0.01em] text-black shadow-[0_4px_10px_rgba(0,0,0,0.12)] transition-shadow hover:shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
          >
            Contact
          </Link>
        </div>
      </aside>
    </>
  );
}
