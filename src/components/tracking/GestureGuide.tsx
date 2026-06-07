"use client";

import { GlassPanel } from "@/components/ui/GlassPanel";

const gestures = [
  { emoji: "✋", label: "Open Palm", desc: "Show hand" },
  { emoji: "✊", label: "Fist", desc: "Clear canvas" },
  { emoji: "✌️", label: "Peace", desc: "Peace sign" },
  { emoji: "👍", label: "Thumbs Up", desc: "Thumbs up" },
  { emoji: "☝️", label: "Point", desc: "Air draw" },
];

export function GestureGuide() {
  return (
    <GlassPanel className="p-4" neon="magenta">
      <p className="font-display text-xs tracking-[0.2em] text-fuchsia-400 uppercase mb-3">
        Gesture Guide
      </p>
      <div className="space-y-2">
        {gestures.map((g) => (
          <div key={g.label} className="flex items-center gap-3">
            <span className="text-xl w-8 text-center">{g.emoji}</span>
            <div>
              <p className="font-display text-xs text-gray-300">{g.label}</p>
              <p className="font-mono text-xs text-gray-500">{g.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
