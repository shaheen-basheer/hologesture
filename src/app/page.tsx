"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { NeonButton } from "@/components/ui/NeonButton";
import { GlassPanel } from "@/components/ui/GlassPanel";

const features = [
  { icon: "✋", title: "Real-Time Hand Tracking", desc: "Detects up to 2 hands simultaneously. All 21 landmarks tracked at high framerate using MediaPipe.", neon: "cyan" as const },
  { icon: "✨", title: "Neon Finger Trails", desc: "Glowing gradient trails follow your fingertip in real time. Fades smoothly for a cinematic effect.", neon: "magenta" as const },
  { icon: "🤖", title: "Gesture Recognition", desc: "Recognizes Open Palm, Fist, Peace Sign, Thumbs Up, and Pointing — live, in your browser.", neon: "lime" as const },
  { icon: "✏️", title: "Air Drawing", desc: "Point one finger to draw in the air. Make a fist to clear the canvas. No touch needed.", neon: "cyan" as const },
  { icon: "⚡", title: "60 FPS Performance", desc: "Fully optimized rendering pipeline using requestAnimationFrame. No backend, no latency.", neon: "magenta" as const },
  { icon: "🌐", title: "100% Browser-Based", desc: "No installs, no plugins, no accounts. Pure Web APIs + MediaPipe WASM running client-side.", neon: "lime" as const },
];

const gestures = [
  { emoji: "✋", label: "Open Palm",  color: "#00ffff" },
  { emoji: "✊", label: "Fist",       color: "#ff00ff" },
  { emoji: "✌️", label: "Peace Sign", color: "#00ff88" },
  { emoji: "👍", label: "Thumbs Up",  color: "#ff6600" },
  { emoji: "☝️", label: "Pointing",  color: "#8800ff" },
];

function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; alpha: number; size: number; color: string }> = [];
    const COLORS = ["#00ffff", "#ff00ff", "#00ff88"];

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.1,
        size: Math.random() * 2 + 0.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.round(p.alpha * 255).toString(16).padStart(2, "0");
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 opacity-40" />;
}

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <CyberBackground />
      <div className="fixed inset-0 z-0 cyber-grid opacity-30" />
      <div className="fixed inset-0 z-0 scanlines pointer-events-none" />

      {/* NAVBAR */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-cyan-400/10">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-full border border-cyan-400/50" />
            <div className="absolute inset-1 rounded-full bg-cyan-400/20 pulse-ring" />
            <div className="absolute inset-2 rounded-full bg-cyan-400" />
          </div>
          <span className="font-display text-sm font-bold tracking-[0.3em] text-cyan-400 flicker">HOLOGESTURE</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="font-mono text-xs text-gray-400 hover:text-cyan-400 transition-colors animated-underline tracking-widest uppercase">Features</a>
          <a href="#gestures" className="font-mono text-xs text-gray-400 hover:text-cyan-400 transition-colors animated-underline tracking-widest uppercase">Gestures</a>
          <a href="#about" className="font-mono text-xs text-gray-400 hover:text-cyan-400 transition-colors animated-underline tracking-widest uppercase">About</a>
          <Link href="/tracking"><NeonButton size="sm">Launch →</NeonButton></Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative z-10 min-h-[90vh] flex flex-col items-center justify-center text-center px-6 py-24">
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_6px_#4ade80] animate-pulse" />
          <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">AI-Powered • Browser-Native • Zero Install</span>
        </div>
        <h1 className="font-display text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
          <span className="gradient-text">HOLO</span><br />
          <span className="text-white opacity-90">GESTURE</span>
        </h1>
        <p className="font-body text-xl md:text-2xl text-gray-400 max-w-2xl mb-4 leading-relaxed">
          Control your browser with <span className="text-cyan-400 font-semibold">hand gestures</span>.
          No hardware. No plugins.<br />
          Just your <span className="text-fuchsia-400 font-semibold">webcam</span> and <span className="text-green-400 font-semibold">AI</span>.
        </p>
        <p className="font-mono text-sm text-gray-600 mb-12 tracking-wider">Powered by MediaPipe · Runs 100% client-side</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/tracking"><NeonButton size="lg" variant="primary">⚡ Start Tracking</NeonButton></Link>
          <a href="#features"><NeonButton size="lg" variant="secondary">Explore Features</NeonButton></a>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="font-mono text-xs tracking-widest text-gray-500 uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-cyan-400 to-transparent" />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-mono text-xs tracking-[0.4em] text-cyan-400 uppercase mb-4">// CAPABILITIES</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text">Built for the Future</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <GlassPanel key={f.title} neon={f.neon} className="feature-card p-6">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-display text-sm font-bold tracking-wider text-white mb-3 uppercase">{f.title}</h3>
                <p className="font-body text-gray-400 leading-relaxed text-sm">{f.desc}</p>
              </GlassPanel>
            ))}
          </div>
        </div>
      </section>

      {/* GESTURES */}
      <section id="gestures" className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-mono text-xs tracking-[0.4em] text-fuchsia-400 uppercase mb-4">// RECOGNITION</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">Gesture Library</h2>
            <p className="font-body text-gray-500 mt-4">Recognized live in your browser using landmark geometry.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {gestures.map((g) => (
              <GlassPanel key={g.label} className="feature-card flex flex-col items-center gap-3 px-8 py-6 min-w-[140px]" neon="cyan">
                <span className="text-5xl">{g.emoji}</span>
                <span className="font-display text-xs font-bold tracking-widest uppercase" style={{ color: g.color, textShadow: `0 0 10px ${g.color}` }}>{g.label}</span>
              </GlassPanel>
            ))}
          </div>
          <GlassPanel className="mt-10 p-6 flex items-center gap-6" neon="magenta">
            <span className="text-4xl shrink-0">✏️</span>
            <div>
              <p className="font-display text-sm font-bold text-fuchsia-400 tracking-wider uppercase mb-1">Air Drawing Mode</p>
              <p className="font-body text-gray-400 text-sm">
                Raise only your <span className="text-white">index finger</span> to draw on the virtual canvas.
                Show a <span className="text-white">fist</span> to erase everything. Colors cycle automatically.
              </p>
            </div>
          </GlassPanel>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono text-xs tracking-[0.4em] text-green-400 uppercase mb-4">// HOW IT WORKS</p>
          <h2 className="font-display text-4xl font-bold text-white mb-16">Three Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Allow Camera", desc: "Grant webcam access. No data leaves your device.", icon: "📷" },
              { step: "02", title: "AI Detects Hands", desc: "MediaPipe runs in-browser via WebAssembly at 30-60 FPS.", icon: "🤖" },
              { step: "03", title: "Interact", desc: "Landmarks, trails, gesture labels — all rendered live on canvas.", icon: "✨" },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="font-display text-6xl font-black text-gray-800 absolute -top-4 left-1/2 -translate-x-1/2 select-none">{item.step}</div>
                <GlassPanel className="pt-8 pb-6 px-4 feature-card text-center">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-display text-sm font-bold text-cyan-400 tracking-wider uppercase mb-2">{item.title}</h3>
                  <p className="font-body text-gray-400 text-sm">{item.desc}</p>
                </GlassPanel>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <GlassPanel className="p-10" neon="cyan">
            <div className="text-center mb-8">
              <p className="font-mono text-xs tracking-[0.4em] text-cyan-400 uppercase mb-4">// TECH STACK</p>
              <h2 className="font-display text-3xl font-bold text-white">How It&apos;s Built</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { name: "Next.js 15", color: "#ffffff" }, { name: "TypeScript", color: "#3178c6" },
                { name: "Tailwind CSS", color: "#38bdf8" }, { name: "MediaPipe", color: "#00ff88" },
                { name: "React Hooks", color: "#61dafb" }, { name: "HTML Canvas", color: "#ff6600" },
                { name: "WebAssembly", color: "#a855f7" }, { name: "Vercel Ready", color: "#00ffff" },
              ].map((tech) => (
                <div key={tech.name} className="px-3 py-2 rounded border border-white/10 bg-white/5 text-center">
                  <span className="font-mono text-xs font-bold" style={{ color: tech.color }}>{tech.name}</span>
                </div>
              ))}
            </div>
            <p className="font-body text-gray-400 text-center leading-relaxed">
              HoloGesture uses <span className="text-cyan-400">Google&apos;s MediaPipe Hands</span> WASM model to detect
              21 hand landmarks per hand at up to 60 FPS — entirely in your browser. Gestures are recognized by analyzing
              landmark geometry. All rendering happens on layered HTML5 canvases.
              <span className="text-white"> Zero backend. Zero data collection.</span>
            </p>
          </GlassPanel>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-24 px-6 text-center">
        <p className="font-mono text-xs tracking-[0.4em] text-gray-600 uppercase mb-6">// READY?</p>
        <h2 className="font-display text-5xl md:text-7xl font-black gradient-text mb-8">Try It Now</h2>
        <p className="font-body text-gray-500 mb-10 max-w-md mx-auto">No setup. No account. Just your hand and a webcam.</p>
        <Link href="/tracking"><NeonButton size="lg" variant="primary">⚡ Launch HoloGesture</NeonButton></Link>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-cyan-400/10 py-8 px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display text-xs tracking-[0.3em] text-cyan-400/60 uppercase">HoloGesture</span>
        <span className="font-mono text-xs text-gray-700">Built with MediaPipe · Runs 100% in browser · No data collected</span>
        <span className="font-mono text-xs text-gray-700">{new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}