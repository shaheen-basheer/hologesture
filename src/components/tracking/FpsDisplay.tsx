"use client";

import { GlassPanel } from "@/components/ui/GlassPanel";

interface FpsDisplayProps {
  fps: number;
}

export function FpsDisplay({ fps }: FpsDisplayProps) {
  const fpsColor =
    fps >= 25 ? "text-green-400" : fps >= 15 ? "text-yellow-400" : "text-red-400";
  const fpsGlow =
    fps >= 25
      ? "shadow-[0_0_8px_#4ade80]"
      : fps >= 15
      ? "shadow-[0_0_8px_#facc15]"
      : "shadow-[0_0_8px_#f87171]";

  return (
    <GlassPanel className="px-4 py-2 flex items-center gap-2">
      <span className="font-mono text-xs text-gray-400 uppercase tracking-widest">FPS</span>
      <span className={`font-display font-bold text-lg ${fpsColor} ${fpsGlow}`}>
        {fps}
      </span>
    </GlassPanel>
  );
}
