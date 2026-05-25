"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { Menu, X, Terminal, Cpu } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Tech Stack", href: "#tech-stack" },
    { name: "Pipeline", href: "#pipeline" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300 px-4 sm:px-6 py-4",
        scrolled ? "top-2 px-6 sm:px-8" : "top-0"
      )}
    >
      <div
        className={cn(
          "container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 transition-all duration-300",
          scrolled
            ? "rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl"
            : "bg-transparent"
        )}
      >
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black font-black">
              <Cpu className="h-5 w-5 text-black" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent transition-all group-hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              Starter
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/5 p-1 backdrop-blur-md md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-slate-300 transition-all hover:bg-white/10 hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href="https://github.com" target="_blank" rel="noreferrer">
            <Button
              variant="outline"
              className="hidden md:inline-flex h-9 rounded-full border-white/10 bg-white/5 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <Terminal className="mr-1.5 h-3.5 w-3.5" />
              Documentation
            </Button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white md:hidden z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-2xl font-bold text-slate-300 hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="w-full px-12 mt-4">
              <Link href="https://github.com" target="_blank" className="w-full">
                <Button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold h-14 rounded-2xl text-lg w-full border-none">
                  Documentation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
