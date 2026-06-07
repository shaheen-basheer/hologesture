# HoloGesture 🖐️

> Browser-based AI hand tracking. Interact using hand gestures detected through your webcam.

![HoloGesture](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=nextdotjs)
![MediaPipe](https://img.shields.io/badge/MediaPipe-Hands-blue?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan?style=flat-square&logo=tailwindcss)

---

## ✨ Features

- **Real-time hand tracking** — up to 2 hands, 21 landmarks each
- **Neon finger trails** — glowing gradient trails following your fingertip
- **Gesture recognition** — Open Palm, Fist, Peace Sign, Thumbs Up, Pointing
- **Air drawing** — draw on a virtual canvas with your index finger
- **Fist to clear** — raise a fist to wipe the canvas
- **FPS indicator** — live performance monitor
- **Futuristic UI** — glassmorphism, neon glow, cyber grid
- **Zero backend** — 100% runs in the browser via MediaPipe WASM

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- A webcam

### Installation

```bash
# 1. Clone or unzip the project
cd hologesture

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open browser
open http://localhost:3000
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata + fonts
│   ├── globals.css         # Global styles, custom utilities
│   ├── page.tsx            # Landing/home page
│   └── tracking/
│       └── page.tsx        # Live tracking page
│
├── components/
│   ├── ui/
│   │   ├── GlassPanel.tsx  # Reusable glassmorphism panel
│   │   └── NeonButton.tsx  # Reusable neon border button
│   └── tracking/
│       ├── TrackingView.tsx    # Main tracking orchestrator
│       ├── GestureDisplay.tsx  # Live gesture panel
│       ├── GestureGuide.tsx    # Gesture reference card
│       └── FpsDisplay.tsx      # FPS counter
│
├── hooks/
│   └── useHandTracking.ts  # Core MediaPipe + state logic
│
├── lib/
│   └── handConnections.ts  # MediaPipe skeleton edge pairs
│
├── types/
│   └── mediapipe.ts        # TypeScript types
│
└── utils/
    ├── canvasRenderer.ts   # All canvas drawing functions
    └── gestureRecognition.ts  # Landmark → gesture logic
```

---

## 🖐️ Gesture Reference

| Gesture    | Action               |
|------------|----------------------|
| ✋ Open Palm  | Detected + displayed |
| ✊ Fist      | Clears drawing canvas |
| ✌️ Peace    | Detected + displayed |
| 👍 Thumbs Up | Detected + displayed |
| ☝️ Pointing  | Activates air drawing |

---

## 🔧 Available Scripts

```bash
npm run dev      # Development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## ☁️ Deploy to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts — it auto-detects Next.js
# Production deploy:
vercel --prod
```

### Option 2: Vercel Dashboard

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy** — done in ~60 seconds

> The `vercel.json` in this repo adds COEP/COOP headers required for SharedArrayBuffer (used by MediaPipe WASM).

---

## 🧠 How It Works

1. **Camera** — `getUserMedia` requests webcam access
2. **MediaPipe Hands** — WASM model loads via CDN, processes each frame
3. **Landmark detection** — 21 3D points per hand at up to 60 FPS
4. **Gesture recognition** — pure geometry: compare tip y-positions to PIP joints
5. **Canvas rendering** — three layered canvases: video, drawing strokes, overlay (landmarks + trail)
6. **Trail system** — timestamp-based fade, gradient color cycling

---

## ⚙️ Configuration

Tweak `src/hooks/useHandTracking.ts` → `hands.setOptions()`:

```ts
hands.setOptions({
  maxNumHands: 2,         // 1 or 2
  modelComplexity: 1,     // 0 = faster, 1 = accurate
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.5,
});
```

Tweak trail behavior in `src/utils/canvasRenderer.ts`:
```ts
const TRAIL_DURATION_MS = 800;  // how long trails linger
const TRAIL_MAX_POINTS  = 60;   // max stored points
```

---

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Edge 90+   | ✅ Full |
| Firefox 90+ | ✅ Full |
| Safari 15+ | ✅ Full |
| Mobile Chrome | ✅ Works (front camera) |

> Requires HTTPS in production for `getUserMedia`.

---

## 📄 License

MIT — free to use, modify, and deploy.
