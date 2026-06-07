import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
}

const variants = {
  primary:
    "border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black shadow-[0_0_15px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.6)]",
  secondary:
    "border-fuchsia-400 text-fuchsia-400 hover:bg-fuchsia-400 hover:text-black shadow-[0_0_15px_rgba(255,0,255,0.3)] hover:shadow-[0_0_30px_rgba(255,0,255,0.6)]",
  danger:
    "border-red-400 text-red-400 hover:bg-red-400 hover:text-black shadow-[0_0_15px_rgba(255,50,50,0.3)] hover:shadow-[0_0_30px_rgba(255,50,50,0.6)]",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function NeonButton({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: NeonButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "font-display font-bold tracking-widest uppercase border-2 rounded-lg",
        "bg-transparent transition-all duration-200",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </button>
  );
}
