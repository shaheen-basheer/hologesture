"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  NormalizedLandmark,
  GestureResult,
  TrailPoint,
  DrawingStroke,
  Point2D,
} from "@/types/mediapipe";
import { recognizeGesture } from "@/utils/gestureRecognition";
import {
  landmarkToCanvas,
  updateTrail,
  drawHandSkeleton,
  drawTrail,
  drawStrokes,
  getDrawingColor,
} from "@/utils/canvasRenderer";

/** Load a script tag once and resolve when ready */
function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.crossOrigin = "anonymous";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.head.appendChild(script);
  });
}

// Module-level cache — survives Stop/Start cycles without re-downloading
let cachedHandsInstance: any = null;
let handsInitPromise: Promise<any> | null = null;

/** Get or create the MediaPipe Hands instance (cached after first load) */
async function getHandsInstance(onResultsCb: (r: any) => void): Promise<any> {
  if (cachedHandsInstance) {
    cachedHandsInstance.onResults(onResultsCb);
    return cachedHandsInstance;
  }
  if (!handsInitPromise) {
    handsInitPromise = (async () => {
      const CDN = "https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240";
      await loadScript(`${CDN}/hands.js`);
      let HandsConstructor: any = null;
      for (let i = 0; i < 50; i++) {
        const w = window as any;
        if (w.Hands) { HandsConstructor = w.Hands; break; }
        if (w.mediapipe?.Hands) { HandsConstructor = w.mediapipe.Hands; break; }
        await new Promise((r) => setTimeout(r, 100));
      }
      if (!HandsConstructor) throw new Error("MediaPipe Hands global not found");
      const hands = new HandsConstructor({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${file}`,
      });
      hands.setOptions({
        maxNumHands: 2,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.5,
      });
      hands.onResults(onResultsCb);
      cachedHandsInstance = hands;
      return hands;
    })();
  }
  return handsInitPromise;
}

interface UseHandTrackingProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  overlayCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  drawingCanvasRef: React.RefObject<HTMLCanvasElement | null>;
}

interface UseHandTrackingReturn {
  isTracking: boolean;
  fps: number;
  gestureResult: GestureResult;
  handsDetected: number;
  isDrawing: boolean;
  startTracking: () => Promise<void>;
  stopTracking: () => void;
  clearCanvas: () => void;
  error: string | null;
}

const DEFAULT_GESTURE: GestureResult = {
  gesture: "none",
  label: "No Gesture",
  emoji: "👋",
  confidence: 0,
};

export function useHandTracking({
  videoRef,
  overlayCanvasRef,
  drawingCanvasRef,
}: UseHandTrackingProps): UseHandTrackingReturn {
  const [isTracking, setIsTracking] = useState(false);
  const [fps, setFps] = useState(0);
  const [gestureResult, setGestureResult] = useState<GestureResult>(DEFAULT_GESTURE);
  const [handsDetected, setHandsDetected] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Refs for mutable state that shouldn't trigger re-renders
  const streamRef = useRef<MediaStream | null>(null);
  const handsRef = useRef<import("@mediapipe/hands").Hands | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);
  const fpsCounterRef = useRef<number[]>([]);
  const trailRef = useRef<TrailPoint[]>([]);
  const strokesRef = useRef<DrawingStroke[]>([]);
  const currentStrokeRef = useRef<DrawingStroke | null>(null);
  const isDrawingRef = useRef(false);

  /**
   * Clear the air-drawing canvas and reset strokes.
   */
  const clearCanvas = useCallback(() => {
    strokesRef.current = [];
    currentStrokeRef.current = null;
    const canvas = drawingCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [drawingCanvasRef]);

  /**
   * Main frame processing callback — called by MediaPipe on each result.
   */
  const onResults = useCallback(
    (results: {
      multiHandLandmarks?: NormalizedLandmark[][];
      multiHandedness?: Array<{ label: string; score: number; index: number }>;
    }) => {
      const overlay = overlayCanvasRef.current;
      const drawing = drawingCanvasRef.current;
      const video = videoRef.current;
      if (!overlay || !drawing || !video) return;

      const w = overlay.width;
      const h = overlay.height;

      // ---- FPS calculation ----
      const now = performance.now();
      fpsCounterRef.current.push(now);
      fpsCounterRef.current = fpsCounterRef.current.filter((t) => now - t < 1000);
      if (Math.floor(now / 500) !== Math.floor(lastFrameTimeRef.current / 500)) {
        setFps(fpsCounterRef.current.length);
      }
      lastFrameTimeRef.current = now;

      // ---- Clear overlay ----
      const overlayCtx = overlay.getContext("2d");
      const drawingCtx = drawing.getContext("2d");
      if (!overlayCtx || !drawingCtx) return;

      overlayCtx.clearRect(0, 0, w, h);

      const landmarks = results.multiHandLandmarks ?? [];
      setHandsDetected(landmarks.length);

      let gesture = DEFAULT_GESTURE;
      let indexTip: Point2D | null = null;

      if (landmarks.length > 0) {
        // Draw skeleton for each hand
        for (let i = 0; i < landmarks.length; i++) {
          drawHandSkeleton(overlayCtx, landmarks[i], w, h, i);
        }

        // Use first hand for gesture and drawing
        gesture = recognizeGesture(landmarks[0]);
        indexTip = landmarkToCanvas(landmarks[0][8], w, h); // Index finger tip

        // ---- Handle air drawing ----
        const isPointingGesture = gesture.gesture === "pointing";
        const isFist = gesture.gesture === "closed_fist";

        if (isFist) {
          // Fist clears canvas
          clearCanvas();
          isDrawingRef.current = false;
          setIsDrawing(false);
        } else if (isPointingGesture && indexTip) {
          // Pointing draws on canvas
          if (!isDrawingRef.current) {
            // Start new stroke
            const color = getDrawingColor(now);
            currentStrokeRef.current = { points: [indexTip], color, width: 3 };
            strokesRef.current.push(currentStrokeRef.current);
            isDrawingRef.current = true;
            setIsDrawing(true);
          } else if (currentStrokeRef.current) {
            // Continue stroke
            currentStrokeRef.current.points.push(indexTip);
          }
        } else {
          isDrawingRef.current = false;
          setIsDrawing(false);
        }

        // ---- Update neon trail ----
        if (indexTip) {
          trailRef.current = updateTrail(trailRef.current, indexTip, now);
        }
      } else {
        trailRef.current = [];
        isDrawingRef.current = false;
        setIsDrawing(false);
      }

      setGestureResult(gesture);

      // ---- Render drawing canvas ----
      drawingCtx.clearRect(0, 0, w, h);
      drawStrokes(drawingCtx, strokesRef.current);

      // ---- Render trail on overlay ----
      drawTrail(overlayCtx, trailRef.current, now);
    },
    [overlayCanvasRef, drawingCanvasRef, videoRef, clearCanvas]
  );

  /**
   * Initialize MediaPipe Hands and webcam.
   */
  const startTracking = useCallback(async () => {
    try {
      setError(null);

      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
      });
      streamRef.current = stream;

      const video = videoRef.current;
      if (!video) return;

      video.srcObject = stream;
      await video.play();

      // Sync canvas size to video
      const syncSize = () => {
        const vw = video.videoWidth || 1280;
        const vh = video.videoHeight || 720;
        if (overlayCanvasRef.current) {
          overlayCanvasRef.current.width = vw;
          overlayCanvasRef.current.height = vh;
        }
        if (drawingCanvasRef.current) {
          drawingCanvasRef.current.width = vw;
          drawingCanvasRef.current.height = vh;
        }
      };
      video.addEventListener("loadedmetadata", syncSize);
      syncSize();

      // Get cached Hands instance (fast on 2nd+ call — no re-download)
      const hands = await getHandsInstance(onResults);
      handsRef.current = hands;

      // Frame processing loop
      const processFrame = async () => {
        if (video.readyState >= 2 && handsRef.current) {
          await handsRef.current.send({ image: video });
        }
        animFrameRef.current = requestAnimationFrame(processFrame);
      };

      animFrameRef.current = requestAnimationFrame(processFrame);
      setIsTracking(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(`Camera error: ${message}`);
      console.error("Hand tracking error:", err);
    }
  }, [videoRef, overlayCanvasRef, drawingCanvasRef, onResults]);

  /**
   * Stop tracking — pauses camera and loop but keeps Hands instance cached.
   * Next Start call will be instant (no re-download needed).
   */
  const stopTracking = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    // Do NOT close handsRef — keep the cached instance alive for fast restart
    handsRef.current = null;

    trailRef.current = [];
    strokesRef.current = [];
    setIsTracking(false);
    setHandsDetected(0);
    setGestureResult(DEFAULT_GESTURE);
    setFps(0);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTracking();
    };
  }, [stopTracking]);

  return {
    isTracking,
    fps,
    gestureResult,
    handsDetected,
    isDrawing,
    startTracking,
    stopTracking,
    clearCanvas,
    error,
  };
}