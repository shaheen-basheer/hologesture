import { NormalizedLandmark, TrailPoint, DrawingStroke, Point2D } from "@/types/mediapipe";
import { HAND_CONNECTIONS } from "@/lib/handConnections";
import { HandLandmark } from "@/types/mediapipe";

const TRAIL_DURATION_MS = 800;
const TRAIL_MAX_POINTS = 60;

// Neon color palette for hands
const HAND_COLORS = ["#00ffff", "#ff00ff"];

/**
 * Convert a normalized landmark to canvas pixel coordinates.
 * Mirrors x-axis for natural webcam feel.
 */
export function landmarkToCanvas(
  landmark: NormalizedLandmark,
  width: number,
  height: number
): Point2D {
  return {
    x: (1 - landmark.x) * width, // mirror x
    y: landmark.y * height,
  };
}

/**
 * Draw the hand skeleton and landmark dots on a canvas context.
 */
export function drawHandSkeleton(
  ctx: CanvasRenderingContext2D,
  landmarks: NormalizedLandmark[],
  width: number,
  height: number,
  handIndex: number
): void {
  const color = HAND_COLORS[handIndex % HAND_COLORS.length];

  // Draw connections (bones)
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.shadowBlur = 12;
  ctx.shadowColor = color;

  for (const [start, end] of HAND_CONNECTIONS) {
    const p1 = landmarkToCanvas(landmarks[start], width, height);
    const p2 = landmarkToCanvas(landmarks[end], width, height);

    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  // Draw landmark dots
  for (let i = 0; i < landmarks.length; i++) {
    const p = landmarkToCanvas(landmarks[i], width, height);
    const isTip = [
      HandLandmark.THUMB_TIP,
      HandLandmark.INDEX_FINGER_TIP,
      HandLandmark.MIDDLE_FINGER_TIP,
      HandLandmark.RING_FINGER_TIP,
      HandLandmark.PINKY_TIP,
    ].includes(i);

    const radius = isTip ? 7 : 4;

    // Outer glow ring
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius + 3, 0, Math.PI * 2);
    ctx.fillStyle = `${color}33`;
    ctx.fill();

    // Inner dot
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.shadowBlur = 20;
    ctx.shadowColor = color;
    ctx.fill();
  }

  ctx.shadowBlur = 0;
}

/**
 * Add a new point to the trail array, maintaining max length.
 */
export function updateTrail(
  trail: TrailPoint[],
  point: Point2D,
  now: number
): TrailPoint[] {
  const updated = [
    ...trail.filter((p) => now - p.timestamp < TRAIL_DURATION_MS),
    { ...point, timestamp: now, alpha: 1 },
  ];
  if (updated.length > TRAIL_MAX_POINTS) {
    return updated.slice(updated.length - TRAIL_MAX_POINTS);
  }
  return updated;
}

/**
 * Draw neon trail on canvas.
 */
export function drawTrail(
  ctx: CanvasRenderingContext2D,
  trail: TrailPoint[],
  now: number
): void {
  if (trail.length < 2) return;

  for (let i = 1; i < trail.length; i++) {
    const age = now - trail[i].timestamp;
    const alpha = Math.max(0, 1 - age / TRAIL_DURATION_MS);
    const progress = i / trail.length;

    // Gradient from cyan to magenta along trail
    const r = Math.floor(0 + progress * 255);
    const g = Math.floor(255 * (1 - progress));
    const b = 255;

    ctx.beginPath();
    ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
    ctx.lineTo(trail[i].x, trail[i].y);

    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
    ctx.lineWidth = Math.max(1, 4 * alpha);
    ctx.lineCap = "round";
    ctx.shadowBlur = 15 * alpha;
    ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${alpha})`;
    ctx.stroke();
  }

  ctx.shadowBlur = 0;
}

/**
 * Draw all air-drawing strokes on the drawing canvas.
 */
export function drawStrokes(
  ctx: CanvasRenderingContext2D,
  strokes: DrawingStroke[]
): void {
  for (const stroke of strokes) {
    if (stroke.points.length < 2) continue;

    ctx.beginPath();
    ctx.moveTo(stroke.points[0].x, stroke.points[0].y);

    for (let i = 1; i < stroke.points.length; i++) {
      // Smooth curve through points
      const prev = stroke.points[i - 1];
      const curr = stroke.points[i];
      const midX = (prev.x + curr.x) / 2;
      const midY = (prev.y + curr.y) / 2;
      ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
    }

    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = stroke.width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowBlur = 20;
    ctx.shadowColor = stroke.color;
    ctx.stroke();
  }

  ctx.shadowBlur = 0;
}

/**
 * Generate a neon drawing color based on current time (cycles through hues).
 */
export function getDrawingColor(timestamp: number): string {
  const hue = (timestamp / 30) % 360;
  return `hsl(${hue}, 100%, 65%)`;
}