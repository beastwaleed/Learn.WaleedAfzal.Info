import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-[0.6875rem] font-semibold leading-5 tracking-[0.01em]",
  {
    variants: {
      variant: {
        default: "border-ink/15 bg-slate-100 text-slate-700",
        primary: "border-cobalt/25 bg-indigo-50 text-cobalt",
        success: "border-emerald-700/20 bg-emerald-50 text-emerald-700",
        warning: "border-amber-600/30 bg-amber-50 text-amber-700",
        danger: "border-red-600/25 bg-red-50 text-red-700",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
