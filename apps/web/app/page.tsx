import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Terminal, Shield, ArrowRight, Layout, Server, Database, Layers, CheckCircle2, Zap } from "lucide-react";

export default function Home() {
  const techStack = [
    {
      title: "Next.js Frontend",
      description: "App router, React Server Components, and dynamic routing configured with TailwindCSS.",
      icon: <Layout className="h-6 w-6 text-cyan-400" />,
      tag: "apps/web"
    },
    {
      title: "NestJS Backend",
      description: "Robust architecture, pre-configured JWT authentication, Applogger, and Config service.",
      icon: <Server className="h-6 w-6 text-blue-500" />,
      tag: "apps/api"
    },
    {
      title: "Prisma ORM",
      description: "PostgreSQL setup with auto-migrations, dynamic PG adapter, and custom database seeding.",
      icon: <Database className="h-6 w-6 text-indigo-400" />,
      tag: "apps/api/prisma"
    },
    {
      title: "Shared UI Package",
      description: "Centralized component design system powered by TailwindCSS and Lucide React icons.",
      icon: <Layers className="h-6 w-6 text-emerald-400" />,
      tag: "packages/ui"
    },
    {
      title: "Shared Schemas",
      description: "Type-safe schemas sharing validation logic between frontend and backend with Zod.",
      icon: <Shield className="h-6 w-6 text-purple-400" />,
      tag: "packages/schemas"
    },
    {
      title: "Turborepo Orchestration",
      description: "High-performance build cache system that schedules pipelines and maximizes pipeline efficiency.",
      icon: <Zap className="h-6 w-6 text-amber-400" />,
      tag: "turbo.json"
    }
  ];

  const pipelineSteps = [
    {
      step: "01",
      title: "Bun Workspace Dependency Link",
      description: "Workspaces linking enables fast local package updates and zero-config imports using workspace:* references."
    },
    {
      step: "02",
      title: "Turborepo Task Pipelines",
      description: "Build, dev, and lint pipelines configured inside turbo.json to handle task scheduling and caching."
    },
    {
      step: "03",
      title: "Clean Typescript Transpilation",
      description: "Shared tsconfig schemas define rigid type rules and enforce absolute code correctness across modules."
    }
  ];

  return (
    <main className="flex min-h-screen flex-col bg-black text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-36 flex flex-col items-center justify-center border-b border-white/5">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          <div className="fidusia-orb fidusia-orb-cyan" />
          <div className="fidusia-orb fidusia-orb-blue" />
          <div className="fidusia-orb fidusia-orb-teal" />
        </div>

        <div className="container mx-auto px-6 text-center relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-950/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-8 animate-pulse">
            <Terminal className="h-3.5 w-3.5" /> Monorepo Starter Template Ready
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight mb-8">
            Build Faster with{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Turborepo
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A premium developer template optimized for build speed, type-safety, and modular architecture. Features Next.js, NestJS, Tailwind, Prisma, and Bun workspaces.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#tech-stack"
              className="inline-flex items-center justify-center h-12 px-6 rounded-full font-bold bg-white text-black hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] text-sm"
            >
              Explore Stack <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#pipeline"
              className="inline-flex items-center justify-center h-12 px-6 rounded-full font-bold border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white transition-all text-sm"
            >
              Pipeline Setup
            </a>
          </div>
        </div>
      </section>

      {/* Tech Stack Cards Section */}
      <section id="tech-stack" className="py-24 border-b border-white/5 relative bg-zinc-950/50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">Architecture Highlights</h2>
            <p className="text-slate-400">
              Clean modular structure where components and schemas are written once and imported directly across all deployment targets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techStack.map((tech, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-3xl border border-white/5 bg-black/40 backdrop-blur-md hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {tech.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{tech.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {tech.description}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[10px] font-mono font-black text-slate-500 uppercase tracking-wider bg-white/5 px-2.5 py-1 rounded-md">
                    {tech.tag}
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pipeline Explanation Section */}
      <section id="pipeline" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-950/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <CheckCircle2 className="h-3.5 w-3.5" /> Built-In Pipelines
              </div>
              <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
                Pipelines Set Up & Pre-configured
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                Your pipeline is fully functional out of the box. Running commands from the root will orchestrate changes seamlessly, caching build steps, compiling common schemas, and launching unified servers in parallel.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl border border-white/5 bg-white/[0.01]">
                  <div className="h-8 w-8 rounded-lg bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center font-mono text-cyan-400 font-bold text-xs">
                    $
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">Launch Dev Environment</h4>
                    <p className="text-xs text-slate-500">Run <code className="text-slate-300">bun dev</code> to launch frontend and API concurrently.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-2xl border border-white/5 bg-white/[0.01]">
                  <div className="h-8 w-8 rounded-lg bg-blue-950/40 border border-blue-500/20 flex items-center justify-center font-mono text-blue-400 font-bold text-xs">
                    $
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">Production Bundler</h4>
                    <p className="text-xs text-slate-500">Run <code className="text-slate-300">bun build</code> to compile schemas and bundle all workspace applications.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-indigo-500/10 blur-3xl rounded-full" />
              <div className="relative border border-white/10 rounded-3xl bg-zinc-950 p-8 space-y-8">
                {pipelineSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-6">
                    <span className="text-2xl font-black text-cyan-500/40 font-mono tracking-tight">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
