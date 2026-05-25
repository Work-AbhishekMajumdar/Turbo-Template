"use client";

import React from "react";
import { Globe2, Terminal } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    {
      title: "Resources",
      items: [
        { name: "Documentation", href: "#" },
        { name: "Tech Stack", href: "#tech-stack" },
        { name: "Pipeline", href: "#pipeline" }
      ]
    },
    {
      title: "Stack",
      items: [
        { name: "Next.js", href: "https://nextjs.org" },
        { name: "NestJS", href: "https://nestjs.com" },
        { name: "Turborepo", href: "https://turbo.build" }
      ]
    }
  ];

  return (
    <footer className="bg-black pt-24 pb-12 relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black font-black text-xl">S</div>
              <span className="text-2xl font-black text-white tracking-tighter">starter</span>
            </div>
            <p className="text-slate-500 max-w-xs leading-relaxed">
              A highly optimized Turborepo monorepo starter kit featuring Next.js, NestJS, TailwindCSS, and Prisma.
            </p>
            <div className="flex items-center gap-4 text-[10px] font-black text-slate-600 uppercase tracking-widest">
              <span className="flex items-center gap-1"><Globe2 className="h-3 w-3" /> Starter Template</span>
              <span>•</span>
              <span>v1.0.0</span>
            </div>
          </div>

          {/* Links Columns */}
          {links.map((group) => (
            <div key={group.title} className="space-y-6">
              <h4 className="text-white font-black uppercase text-xs tracking-[0.2em]">{group.title}</h4>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-600 text-xs font-medium tracking-tight">
            © {currentYear} Starter Monorepo. MIT Licensed.
          </div>
          
          <div className="flex items-center gap-8">
            <span className="text-slate-600 text-xs flex items-center gap-1">
              <Terminal className="h-3.5 w-3.5 text-slate-500" />
              Pre-configured CI/CD Ready
            </span>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Pipeline Active</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
