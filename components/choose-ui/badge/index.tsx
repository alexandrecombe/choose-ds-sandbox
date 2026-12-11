/**
 * Base : reui — badge (Base UI)
 * https://reui.io/docs/badge
 * Restylé Choose. Voir SOURCES.md.
 */
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center w-fit border border-transparent font-sans font-medium whitespace-nowrap outline-hidden transition-shadow",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-3",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border-border bg-transparent",
        info: "bg-info-accent text-info-accent-foreground",
        progress:
          "bg-progress-accent text-progress-accent-foreground",
        success:
          "bg-success-accent text-success-accent-foreground",
        warning:
          "bg-warning-accent text-warning-accent-foreground",
        destructive:
          "bg-destructive-accent text-destructive-accent-foreground",
        "primary-light":
          "border-primary/10 bg-primary/10 text-primary dark:border-primary/25 dark:bg-primary/15 dark:text-primary",
        "primary-outline": "bg-background border-border text-primary",
        "tertiary-light": "bg-tertiary-accent text-tertiary-accent-foreground",
      },
      size: {
        /* Aligné sur le Figma CDS (Badge, propriété Size) : hauteur, padding
           horizontal, taille de texte et gap. Le texte 10px n'a pas de token
           (text-2xs absent du thème) : voir GAPS.md. */
        xs: "px-1 text-[0.625rem] leading-none h-4 min-w-4 gap-0.5",
        sm: "px-1.5 text-[0.625rem] leading-none h-4.5 min-w-4.5 gap-0.75",
        default: "px-2 text-xs leading-none h-5 min-w-5 gap-1",
        lg: "px-2 text-xs leading-none h-5.5 min-w-5.5 gap-1",
        xl: "px-2.5 text-sm leading-none h-7 min-w-7 gap-1.5",
      },
      /** `default`: rayon Choose (--radius-sm). `full`: pilule. */
      radius: {
        default: "rounded-sm",
        full: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      radius: "default",
    },
  },
);

interface BadgeProps extends useRender.ComponentProps<"span"> {
  variant?: VariantProps<typeof badgeVariants>["variant"];
  size?: VariantProps<typeof badgeVariants>["size"];
  radius?: VariantProps<typeof badgeVariants>["radius"];
}

function Badge({
  className,
  variant,
  size,
  radius,
  render,
  ...props
}: BadgeProps) {
  const defaultProps = {
    "data-slot": "badge",
    className: cn(badgeVariants({ variant, size, radius, className })),
  };

  return useRender({
    defaultTagName: "span",
    render,
    props: mergeProps<"span">(defaultProps, props),
  });
}

export { Badge, badgeVariants, type BadgeProps };
