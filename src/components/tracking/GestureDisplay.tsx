"use client";

import { GestureResult } from "@/types/mediapipe";
import { GlassPanel } from "@/components/ui/GlassPanel";

interface GestureDisplayProps {
  gestureResult: GestureResult;
  handsDetected: number;
  isDrawing: boolean;
}

export function GestureDisplay({
  gestureResult,
  handsDetected,
  isDrawing,
}: GestureDisplayProps) {
  const hasGesture = gestureResult.gesture !== "none" && handsDetected > 0;

  return (
    <GlassPanel
      className="p-4 min-w-[200px]"
      neon={hasGesture ? "cyan" : "magenta"}
    >
      {/* Hands detected badge */}
      <div className="flex items-center gap-2 mb-3">
        <div
          className={`w-2 h-2 rounded-full ${
            handsDetected > 0 ? "bg-green-400 shadow-[0_0_8px_#4ade80]" : "bg-red-500"
          }`}
        />
        <span className="font-mono text-xs text-gray-400 tracking-widest uppercase">
          {handsDetected === 0
            ? "No hands"
            : handsDetected === 1
            ? "1 hand"
            : "2 hands"}
        </span>
      </div>

      {/* Gesture emoji */}
      <div className="text-5xl text-center my-3 leading-none">
        {handsDetected > 0 ? gestureResult.emoji : "🤲"}
      </div>

      {/* Gesture label */}
      <div className="text-center">
        <p className="font-display text-xs tracking-[0.2em] text-gray-400 uppercase mb-1">
          Gesture
        </p>
        <p
          className={`font-display text-sm font-bold tracking-wider ${
            hasGesture ? "text-cyan-400" : "text-gray-500"
          }`}
        >
          {handsDetected > 0 ? gestureResult.label : "Waiting..."}
        </p>
      </div>

      {/* Drawing mode indicator */}
      {isDrawing && (
        <div className="mt-3 px-3 py-1 bg-fuchsia-500/20 border border-fuchsia-500/50 rounded-full text-center">
          <span className="font-mono text-xs text-fuchsia-400 tracking-widest animate-pulse">
            ✏ DRAWING
          </span>
        </div>
      )}

      {/* Confidence bar */}
      {hasGesture && (
        <div className="mt-3">
          <div className="flex justify-between mb-1">
            <span className="font-mono text-xs text-gray-500">Confidence</span>
            <span className="font-mono text-xs text-cyan-400">
              {Math.round(gestureResult.confidence * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-1">
            <div
              className="h-1 rounded-full bg-cyan-400 transition-all duration-200"
              style={{
                width: `${gestureResult.confidence * 100}%`,
                boxShadow: "0 0 6px #00ffff",
              }}
            />
          </div>
        </div>
      )}
    </GlassPanel>
  );
}
