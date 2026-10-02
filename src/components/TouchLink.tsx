"use client";

import { useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type TouchLinkProps = React.ComponentPropsWithoutRef<typeof Link>;

/**
 * A link with a touch ripple that grows from the exact point you pressed.
 *
 * The ripple is injected straight into the DOM rather than held in state, so
 * pressing a link never triggers a re-render mid-gesture — which is the kind
 * of thing that used to swallow the click. It is absolutely positioned,
 * clipped by the link, and `pointer-events: none`, so the link's own box
 * never moves and the click still lands where it was aimed.
 */
export function TouchLink({
  children,
  className,
  onPointerDown,
  ...props
}: TouchLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  return (
    <Link
      ref={ref}
      className={cn("relative isolate overflow-hidden", className)}
      onPointerDown={(event) => {
        onPointerDown?.(event);

        const element = ref.current;
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);

        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

        element.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 640);
      }}
      {...props}
    >
      {children}
    </Link>
  );
}
