"use client";

import { useRef, useEffect } from "react";
import { useHandTracking } from "@/hooks/useHandTracking";
import { GestureDisplay } from "./GestureDisplay";
import { FpsDisplay } from "./FpsDisplay";
import { GestureGuide } from "./GestureGuide";
import { NeonButton } from "@/components/ui/NeonButton";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function TrackingView() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const drawingCanvasRef = useRef<HTMLCanvasElement>(null);

  const {
    isTracking,
    fps,
    gestureResult,
    handsDetected,
    isDrawing,
    startTracking,
    stopTracking,
    clearCanvas,
    error,
  } = useHandTracking({ videoRef, overlayCanvasRef, drawingCanvasRef });

  // Auto-start on mount
  useEffect(() => {
    startTracking();
    return () => stopTracking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,255,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Scan line effect */}
      <div
        className="pointer-events-none absolute inset-0 z-20 opacity-5"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,255,0.03) 2px, rgba(0,255,255,0.03) 4px)",
        }}
      />

      {/* ===== Video layer ===== */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ transform: "scaleX(-1)" }} // Mirror for natural feel — canvas handles its own mirroring
        autoPlay
        playsInline
        muted
      />

      {/* ===== Drawing canvas (persists strokes) ===== */}
      <canvas
        ref={drawingCanvasRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ transform: "scaleX(-1)" }}
      />

      {/* ===== Overlay canvas (landmarks + trail) ===== */}
      <canvas
        ref={overlayCanvasRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ transform: "scaleX(-1)" }}
      />

      {/* ===== Corner decorations ===== */}
      <div className="pointer-events-none absolute inset-0">
        {/* Top-left */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-cyan-400/60" />
        {/* Top-right */}
        <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-cyan-400/60" />
        {/* Bottom-left */}
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-cyan-400/60" />
        {/* Bottom-right */}
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-cyan-400/60" />
      </div>

      {/* ===== Header ===== */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30">
        <GlassPanel className="px-6 py-2 flex items-center gap-3">
          <div
            className={`w-2 h-2 rounded-full ${
              isTracking ? "bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse" : "bg-gray-500"
            }`}
          />
          <span className="font-display text-xs tracking-[0.3em] text-cyan-400 uppercase">
            HoloGesture
          </span>
          <div className="w-px h-4 bg-gray-600" />
          <span className="font-mono text-xs text-gray-400">
            {isTracking ? "TRACKING ACTIVE" : "STANDBY"}
          </span>
        </GlassPanel>
      </div>

      {/* ===== Right panel: Gesture + Guide ===== */}
      <div className="absolute top-20 right-4 z-30 flex flex-col gap-3">
        <FpsDisplay fps={fps} />
        <GestureDisplay
          gestureResult={gestureResult}
          handsDetected={handsDetected}
          isDrawing={isDrawing}
        />
        <GestureGuide />
      </div>

      {/* ===== Bottom controls ===== */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        <NeonButton variant="secondary" size="sm" onClick={clearCanvas}>
          Clear Canvas
        </NeonButton>
        {isTracking ? (
          <NeonButton variant="danger" size="sm" onClick={stopTracking}>
            Stop
          </NeonButton>
        ) : (
          <NeonButton variant="primary" size="sm" onClick={startTracking}>
            Start
          </NeonButton>
        )}
      </div>

      {/* ===== Error message ===== */}
      {error && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80">
          <GlassPanel className="p-8 max-w-md text-center" neon="magenta">
            <div className="text-4xl mb-4">⚠️</div>
            <h2 className="font-display text-lg text-red-400 mb-2">Camera Error</h2>
            <p className="font-mono text-sm text-gray-400 mb-6">{error}</p>
            <NeonButton onClick={startTracking}>Retry</NeonButton>
          </GlassPanel>
        </div>
      )}

      {/* ===== Loading overlay ===== */}
      {!isTracking && !error && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black">
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400/20" />
              <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" />
              <div className="absolute inset-2 rounded-full border-b-2 border-fuchsia-400 animate-spin" style={{ animationDirection: "reverse", animationDuration: "0.8s" }} />
            </div>
            <p className="font-display text-sm text-cyan-400 tracking-widest animate-pulse">
              INITIALIZING...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
