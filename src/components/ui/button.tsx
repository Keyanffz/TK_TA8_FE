import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border font-heading font-bold whitespace-nowrap transition-[color,background-color,border-color,scale] duration-150 outline-none active:scale-[0.97] select-none max-md:min-h-11 pointer-coarse:min-h-11 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary-strong",
        highlight: "border-transparent bg-highlight text-highlight-foreground hover:bg-highlight-strong",
        outline: "border-input bg-card text-foreground hover:bg-muted",
        terang: "border-primary-foreground/70 bg-transparent text-primary-foreground hover:bg-primary-strong",
        secondary: "border-transparent bg-primary-soft text-primary-strong hover:bg-primary-soft-strong",
        ghost: "border-transparent text-foreground hover:bg-muted",
        destructive: "border-transparent bg-destructive text-white hover:bg-destructive-strong",
        link: "h-auto border-transparent px-0 text-primary-strong underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 text-sm",
        sm: "h-8 px-3 text-sm",
        lg: "h-12 px-5 text-base",
        icon: "size-10 max-md:min-w-11 pointer-coarse:min-w-11 text-sm",
        "icon-sm": "size-8 max-md:min-w-11 pointer-coarse:min-w-11 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
