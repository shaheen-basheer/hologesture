import type { Metadata } from "next";
import { TrackingView } from "@/components/tracking/TrackingView";

export const metadata: Metadata = {
  title: "HoloGesture — Live Tracking",
  description: "Real-time hand tracking and gesture recognition in your browser.",
};

export default function TrackingPage() {
  return <TrackingView />;
}