import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold tracking-[-0.005em] transition-[transform,box-shadow,background-color,border-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
  {
    variants: {
      variant: {
        default:
          "border border-ink bg-ink text-paper shadow-[3px_3px_0_0_var(--color-highlight)] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_0_var(--color-highlight)]",
        primary:
          "border border-cobalt bg-cobalt text-white shadow-[3px_3px_0_0_var(--color-ink)] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-cobalt-deep hover:shadow-[4px_4px_0_0_var(--color-ink)]",
        destructive:
          "border border-red-700 bg-red-600 text-white shadow-[3px_3px_0_0_var(--color-ink)] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-red-700 hover:shadow-[4px_4px_0_0_var(--color-ink)]",
        outline:
          "border border-ink/25 bg-white text-ink hover:border-ink hover:bg-paper",
        secondary:
          "border border-ink/15 bg-slate-100 text-ink hover:border-ink/30 hover:bg-slate-200",
        ghost: "text-slate-700 hover:bg-ink/[0.06] hover:text-ink",
        link: "h-auto px-0 py-0 text-cobalt underline decoration-cobalt/30 decoration-2 underline-offset-4 hover:decoration-cobalt",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-6 text-[0.9375rem]",
        icon: "h-10 w-10 px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
