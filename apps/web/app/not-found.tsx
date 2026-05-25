"use client";

import React, { useEffect, useRef } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Link from "next/link";
import { gsap } from "gsap";
import { AlertTriangle, Home, Terminal, Compass } from "lucide-react";

export default function NotFound() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth holographic pulse instead of aggressive glitch to prevent eye strain
      const tl = gsap.timeline({ repeat: -1, yoyo: true });
      tl.to(".holo-text", {
        y: -15,
        filter: "drop-shadow(0 0 40px rgba(6,182,212,0.6)) drop-shadow(0 0 60px rgba(139,92,246,0.4))",
        duration: 3,
        ease: "sine.inOut"
      });

      // Entry animations
      gsap.from(".fade-up", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Floating Background Elements
      gsap.to(".floating-orb", {
        y: "random(-40, 40)",
        x: "random(-40, 40)",
        duration: "random(5, 8)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.2
      });

      // 3D Cube Rotation
      gsap.to(".cube-inner", {
        rotationX: 360,
        rotationY: 360,
        duration: 20,
        repeat: -1,
        ease: "none"
      });
      gsap.to(".cube-outer", {
        rotationX: -360,
        rotationY: -360,
        duration: 25,
        repeat: -1,
        ease: "none"
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    gsap.to(".parallax-container", {
      rotationX: ((y - centerY) / centerY) * -10,
      rotationY: ((x - centerX) / centerX) * 10,
      ease: "power2.out",
      duration: 0.5
    });
  };

  const handleMouseLeave = () => {
    gsap.to(".parallax-container", {
      rotationX: 0,
      rotationY: 0,
      ease: "elastic.out(1, 0.5)",
      duration: 1.5
    });
  };

  return (
    <main 
      className="flex min-h-screen flex-col bg-black selection:bg-cyan-500/30 overflow-hidden relative perspective-[2000px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Navbar />

      {/* Abstract Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#06b6d41a_1px,transparent_1px),linear-gradient(to_bottom,#06b6d41a_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div ref={containerRef} className="flex-1 flex flex-col items-center justify-center relative z-10 pt-32 pb-20 px-6">
        
        {/* Floating Orbs */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
          <div className="floating-orb absolute w-[300px] h-[300px] bg-cyan-600/10 blur-[100px] rounded-full mix-blend-screen" />
          <div className="floating-orb absolute w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full mix-blend-screen translate-x-32" />
        </div>

        <div className="text-center relative z-10 max-w-2xl w-full parallax-container transform-gpu transform-style-3d">
          <div className="fade-up inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 mb-8 shadow-[0_0_20px_rgba(6,182,212,0.2)] translate-z-[50px]">
            <AlertTriangle className="h-4 w-4 text-cyan-400 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-cyan-100">Lost Node</span>
          </div>

          <div className="relative flex items-center justify-center mb-6">
            {/* 3D Wireframe Tesseract Element */}
            <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-30 perspective-[1000px] pointer-events-none scale-150">
              {/* Outer Cube */}
              <div className="cube-outer relative w-40 h-40 transform-style-3d">
                <div className="absolute inset-0 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] transform translate-z-[80px]"></div>
                <div className="absolute inset-0 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] transform -translate-z-[80px]"></div>
                <div className="absolute inset-0 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] transform rotate-x-90 translate-z-[80px]"></div>
                <div className="absolute inset-0 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] transform rotate-x-90 -translate-z-[80px]"></div>
                <div className="absolute inset-0 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] transform rotate-y-90 translate-z-[80px]"></div>
                <div className="absolute inset-0 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] transform rotate-y-90 -translate-z-[80px]"></div>
              </div>
              {/* Inner Cube */}
              <div className="cube-inner absolute w-20 h-20 transform-style-3d">
                <div className="absolute inset-0 border-2 border-purple-500/80 shadow-[0_0_20px_rgba(139,92,246,0.6)] transform translate-z-[40px]"></div>
                <div className="absolute inset-0 border-2 border-purple-500/80 shadow-[0_0_20px_rgba(139,92,246,0.6)] transform -translate-z-[40px]"></div>
                <div className="absolute inset-0 border-2 border-purple-500/80 shadow-[0_0_20px_rgba(139,92,246,0.6)] transform rotate-x-90 translate-z-[40px]"></div>
                <div className="absolute inset-0 border-2 border-purple-500/80 shadow-[0_0_20px_rgba(139,92,246,0.6)] transform rotate-x-90 -translate-z-[40px]"></div>
                <div className="absolute inset-0 border-2 border-purple-500/80 shadow-[0_0_20px_rgba(139,92,246,0.6)] transform rotate-y-90 translate-z-[40px]"></div>
                <div className="absolute inset-0 border-2 border-purple-500/80 shadow-[0_0_20px_rgba(139,92,246,0.6)] transform rotate-y-90 -translate-z-[40px]"></div>
              </div>
            </div>

            <h1 className="fade-up holo-text text-8xl md:text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 tracking-tighter leading-none drop-shadow-[0_0_30px_rgba(6,182,212,0.4)] relative translate-z-[100px]">
              404
              <span className="absolute inset-0 text-cyan-500/20 blur-sm translate-x-1 translate-y-1 -z-10">404</span>
              <span className="absolute inset-0 text-purple-500/20 blur-sm -translate-x-1 -translate-y-1 -z-10">404</span>
            </h1>
          </div>

          <h2 className="fade-up text-3xl md:text-4xl font-bold text-white mb-6 translate-z-[60px]">Sector Null</h2>
          
          <div className="fade-up p-6 rounded-2xl bg-black/50 border border-cyan-500/20 font-mono text-sm text-left mb-10 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-2 mb-2 border-b border-cyan-500/20 pb-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="text-slate-400">System Log // fidusia.net</span>
            </div>
            <p className="text-cyan-400/80">
              <span className="text-cyan-500 font-bold">&gt;</span> ERROR 404: The requested node does not exist on this ledger.
            </p>
            <p className="text-slate-500">
              <span className="text-slate-600 font-bold">&gt;</span> Attempting connection trace... FAILED
            </p>
            <p className="text-slate-500">
              <span className="text-slate-600 font-bold">&gt;</span> Recommended Action: Revert to core mainframe.
            </p>
          </div>

          <div className="fade-up flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/" 
              className="group relative w-full sm:w-auto flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-cyan-500 px-8 py-4 text-sm font-black text-black transition-all hover:bg-cyan-400 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)]"
            >
              <span className="relative z-10">Return to Mainframe</span>
              <Home className="relative z-10 h-4 w-4 transition-transform group-hover:scale-110" />
            </Link>
            
            <Link 
              href="/categories" 
              className="w-full sm:w-auto flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-white/10"
            >
              <span>Explore Tracks</span>
              <Compass className="h-4 w-4 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>

      <Footer />
      <style dangerouslySetInnerHTML={{__html: `
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .translate-z-\\[50px\\] { transform: translateZ(50px); }
        .translate-z-\\[60px\\] { transform: translateZ(60px); }
        .translate-z-\\[80px\\] { transform: translateZ(80px); }
        .-translate-z-\\[80px\\] { transform: translateZ(-80px); }
        .translate-z-\\[40px\\] { transform: translateZ(40px); }
        .-translate-z-\\[40px\\] { transform: translateZ(-40px); }
        .translate-z-\\[100px\\] { transform: translateZ(100px); }
        .rotate-x-90 { transform: rotateX(90deg) translateZ(80px); }
        .rotate-y-90 { transform: rotateY(90deg) translateZ(80px); }
        .cube-inner .rotate-x-90 { transform: rotateX(90deg) translateZ(40px); }
        .cube-inner .rotate-y-90 { transform: rotateY(90deg) translateZ(40px); }
      `}} />
    </main>
  );
}
