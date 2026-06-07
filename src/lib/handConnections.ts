import { HandLandmark } from "@/types/mediapipe";

// MediaPipe hand skeleton connections - pairs of landmark indices
export const HAND_CONNECTIONS: [HandLandmark, HandLandmark][] = [
  // Thumb
  [HandLandmark.WRIST, HandLandmark.THUMB_CMC],
  [HandLandmark.THUMB_CMC, HandLandmark.THUMB_MCP],
  [HandLandmark.THUMB_MCP, HandLandmark.THUMB_IP],
  [HandLandmark.THUMB_IP, HandLandmark.THUMB_TIP],
  // Index finger
  [HandLandmark.WRIST, HandLandmark.INDEX_FINGER_MCP],
  [HandLandmark.INDEX_FINGER_MCP, HandLandmark.INDEX_FINGER_PIP],
  [HandLandmark.INDEX_FINGER_PIP, HandLandmark.INDEX_FINGER_DIP],
  [HandLandmark.INDEX_FINGER_DIP, HandLandmark.INDEX_FINGER_TIP],
  // Middle finger
  [HandLandmark.WRIST, HandLandmark.MIDDLE_FINGER_MCP],
  [HandLandmark.MIDDLE_FINGER_MCP, HandLandmark.MIDDLE_FINGER_PIP],
  [HandLandmark.MIDDLE_FINGER_PIP, HandLandmark.MIDDLE_FINGER_DIP],
  [HandLandmark.MIDDLE_FINGER_DIP, HandLandmark.MIDDLE_FINGER_TIP],
  // Ring finger
  [HandLandmark.WRIST, HandLandmark.RING_FINGER_MCP],
  [HandLandmark.RING_FINGER_MCP, HandLandmark.RING_FINGER_PIP],
  [HandLandmark.RING_FINGER_PIP, HandLandmark.RING_FINGER_DIP],
  [HandLandmark.RING_FINGER_DIP, HandLandmark.RING_FINGER_TIP],
  // Pinky
  [HandLandmark.WRIST, HandLandmark.PINKY_MCP],
  [HandLandmark.PINKY_MCP, HandLandmark.PINKY_PIP],
  [HandLandmark.PINKY_PIP, HandLandmark.PINKY_DIP],
  [HandLandmark.PINKY_DIP, HandLandmark.PINKY_TIP],
  // Palm
  [HandLandmark.INDEX_FINGER_MCP, HandLandmark.MIDDLE_FINGER_MCP],
  [HandLandmark.MIDDLE_FINGER_MCP, HandLandmark.RING_FINGER_MCP],
  [HandLandmark.RING_FINGER_MCP, HandLandmark.PINKY_MCP],
];