import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  onClick?: () => void;
  /** solid: grafit plin (pe benzile închise, piatră). ghost: contur. */
  variant?: "gold" | "solid" | "ghost";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Săgeata de la final; implicit doar pe butonul plin. */
  arrow?: boolean;
};

export function MetalButton({
  children,
  onClick,
  variant = "solid",
  size = "md",
  className,
  type = "button",
  disabled,
  arrow,
}: Props) {
  const plin = variant !== "ghost";
  const cuSageata = arrow ?? plin;
  return (
    <motion.button
      type={type}
      disabled={disabled}
      {...(disabled ? {} : { whileHover: { y: -2 }, whileTap: { y: 0, scale: 0.98 } })}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      onClick={onClick}
      className={cn(
        "group/btn relative inline-flex items-center justify-center gap-3 rounded-full font-sans font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow] duration-200 disabled:cursor-not-allowed disabled:opacity-45",
        size === "lg" ? "min-h-14 px-7 text-base" : "min-h-12 px-5 text-[0.9375rem]",
        plin
          ? "bg-primary text-primary-foreground shadow-[0_1px_0_rgb(255_255_255/0.08)_inset,0_10px_24px_-12px_rgb(0_0_0/0.45)] hover:bg-primary/88"
          : "border border-foreground/25 text-foreground hover:border-foreground/60 hover:bg-foreground/[0.04]",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2">{children}</span>
      {cuSageata ? (
        <ArrowRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
        />
      ) : null}
    </motion.button>
  );
}
