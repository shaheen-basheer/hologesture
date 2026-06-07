// Hand landmark indices from MediaPipe
export enum HandLandmark {
  WRIST = 0,
  THUMB_CMC = 1,
  THUMB_MCP = 2,
  THUMB_IP = 3,
  THUMB_TIP = 4,
  INDEX_FINGER_MCP = 5,
  INDEX_FINGER_PIP = 6,
  INDEX_FINGER_DIP = 7,
  INDEX_FINGER_TIP = 8,
  MIDDLE_FINGER_MCP = 9,
  MIDDLE_FINGER_PIP = 10,
  MIDDLE_FINGER_DIP = 11,
  MIDDLE_FINGER_TIP = 12,
  RING_FINGER_MCP = 13,
  RING_FINGER_PIP = 14,
  RING_FINGER_DIP = 15,
  RING_FINGER_TIP = 16,
  PINKY_MCP = 17,
  PINKY_PIP = 18,
  PINKY_DIP = 19,
  PINKY_TIP = 20,
}

// Normalized 3D landmark point
export interface NormalizedLandmark {
  x: number;
  y: number;
  z: number;
  visibility?: number;
}

// Hand tracking result
export interface HandTrackingResult {
  multiHandLandmarks: NormalizedLandmark[][];
  multiHandedness: Array<{
    label: string;
    score: number;
    index: number;
  }>;
}

// Point in 2D canvas space
export interface Point2D {
  x: number;
  y: number;
}

// Trail point with timestamp for fading
export interface TrailPoint extends Point2D {
  timestamp: number;
  alpha: number;
}

// Recognized gestures
export type GestureType =
  | "open_palm"
  | "closed_fist"
  | "peace_sign"
  | "thumbs_up"
  | "pointing"
  | "none";

export interface GestureResult {
  gesture: GestureType;
  label: string;
  emoji: string;
  confidence: number;
}

// Drawing stroke
export interface DrawingStroke {
  points: Point2D[];
  color: string;
  width: number;
}

// App state
export interface TrackingState {
  isTracking: boolean;
  fps: number;
  gestureResult: GestureResult;
  handsDetected: number;
  isDrawing: boolean;
}