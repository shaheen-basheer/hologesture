import { HandLandmark, NormalizedLandmark, GestureResult, GestureType } from "@/types/mediapipe";

/**
 * Returns true if a finger is extended (tip is above PIP joint in y-axis).
 * Note: In MediaPipe, y increases downward, so smaller y = higher on screen.
 */
function isFingerExtended(
  landmarks: NormalizedLandmark[],
  tipIndex: number,
  pipIndex: number
): boolean {
  return landmarks[tipIndex].y < landmarks[pipIndex].y;
}

/**
 * Returns true if the thumb is extended.
 * Thumb extension is measured differently (horizontal spread).
 */
function isThumbExtended(landmarks: NormalizedLandmark[]): boolean {
  const thumbTip = landmarks[HandLandmark.THUMB_TIP];
  const thumbMcp = landmarks[HandLandmark.THUMB_MCP];
  const indexMcp = landmarks[HandLandmark.INDEX_FINGER_MCP];

  // Distance from thumb tip to index MCP vs thumb MCP to index MCP
  const tipDist = Math.abs(thumbTip.x - indexMcp.x);
  const mcpDist = Math.abs(thumbMcp.x - indexMcp.x);
  return tipDist > mcpDist * 0.8;
}

/**
 * Recognize the gesture from a single hand's landmarks.
 */
export function recognizeGesture(landmarks: NormalizedLandmark[]): GestureResult {
  if (!landmarks || landmarks.length < 21) {
    return buildResult("none", 0);
  }

  const indexUp = isFingerExtended(landmarks, HandLandmark.INDEX_FINGER_TIP, HandLandmark.INDEX_FINGER_PIP);
  const middleUp = isFingerExtended(landmarks, HandLandmark.MIDDLE_FINGER_TIP, HandLandmark.MIDDLE_FINGER_PIP);
  const ringUp = isFingerExtended(landmarks, HandLandmark.RING_FINGER_TIP, HandLandmark.RING_FINGER_PIP);
  const pinkyUp = isFingerExtended(landmarks, HandLandmark.PINKY_TIP, HandLandmark.PINKY_PIP);
  const thumbUp = isThumbExtended(landmarks);

  const extendedCount = [indexUp, middleUp, ringUp, pinkyUp].filter(Boolean).length;

  // --- Open Palm: all 4 fingers extended ---
  if (indexUp && middleUp && ringUp && pinkyUp) {
    return buildResult("open_palm", 0.95);
  }

  // --- Closed Fist: no fingers extended ---
  if (!indexUp && !middleUp && !ringUp && !pinkyUp) {
    return buildResult("closed_fist", 0.92);
  }

  // --- Thumbs Up: only thumb extended, all fingers curled ---
  if (thumbUp && !indexUp && !middleUp && !ringUp && !pinkyUp) {
    // Extra check: wrist is below thumb tip
    const wrist = landmarks[HandLandmark.WRIST];
    const thumbTip = landmarks[HandLandmark.THUMB_TIP];
    if (thumbTip.y < wrist.y) {
      return buildResult("thumbs_up", 0.9);
    }
  }

  // --- Peace Sign: index and middle up, ring and pinky down ---
  if (indexUp && middleUp && !ringUp && !pinkyUp) {
    return buildResult("peace_sign", 0.93);
  }

  // --- Pointing: only index finger extended ---
  if (indexUp && !middleUp && !ringUp && !pinkyUp) {
    return buildResult("pointing", 0.94);
  }

  return buildResult("none", 0);
}

/** Build a GestureResult from a gesture type */
function buildResult(gesture: GestureType, confidence: number): GestureResult {
  const meta: Record<GestureType, { label: string; emoji: string }> = {
    open_palm:   { label: "Open Palm",   emoji: "✋" },
    closed_fist: { label: "Closed Fist", emoji: "✊" },
    peace_sign:  { label: "Peace Sign",  emoji: "✌️" },
    thumbs_up:   { label: "Thumbs Up",   emoji: "👍" },
    pointing:    { label: "Pointing",    emoji: "☝️" },
    none:        { label: "No Gesture",  emoji: "👋" },
  };

  return { gesture, ...meta[gesture], confidence };
}