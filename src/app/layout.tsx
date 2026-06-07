import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HoloGesture — AI Hand Tracking",
  description:
    "Browser-based AI hand tracking. Interact with your computer using hand gestures detected through your webcam. Powered by MediaPipe.",
  keywords: ["hand tracking", "gesture recognition", "mediapipe", "AI", "webcam"],
  openGraph: {
    title: "HoloGesture — AI Hand Tracking",
    description: "Gesture-driven interaction. No hardware required.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-black text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}