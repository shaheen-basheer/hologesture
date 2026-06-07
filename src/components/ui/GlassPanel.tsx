import { ReactNode } from "react";
import clsx from "clsx";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  neon?: "cyan" | "magenta" | "lime";
}

const neonStyles = {
  cyan: "border-cyan-400/40 shadow-cyan-400/20",
  magenta: "border-fuchsia-400/40 shadow-fuchsia-400/20",
  lime: "border-green-400/40 shadow-green-400/20",
};

export function GlassPanel({ children, className, neon = "cyan" }: GlassPanelProps) {
  return (
    <div
      className={clsx(
        "backdrop-blur-md bg-black/40 border rounded-xl shadow-lg",
        neonStyles[neon],
        className
      )}
    >
      {children}
    </div>
  );
}
