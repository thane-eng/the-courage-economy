import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-sans text-sm font-semibold tracking-wide uppercase transition-[color,background-color,border-color,transform,opacity] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-50 active:not-disabled:scale-[0.96]",
  {
    variants: {
      variant: {
        gold: "bg-gold text-ink hover:bg-gold-bright",
        outline:
          "border border-hairline bg-transparent text-paper hover:border-gold/50 hover:text-gold-bright",
        ghost: "text-paper-dim hover:text-paper",
        // For light (bg-paper) sections, where the default outline/ghost text would disappear.
        outlineInk:
          "border border-ink/30 bg-transparent text-ink hover:border-gold hover:bg-gold/10",
        ghostInk: "text-ink-soft hover:text-ink",
      },
      size: {
        default: "h-12 px-7",
        lg: "h-14 px-8",
        sm: "h-10 px-4 text-xs",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
