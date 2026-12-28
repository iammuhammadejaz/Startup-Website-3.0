"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

/** Link to the homepage that always ends at the top, even when you're already on the homepage. */
export function HomeLink({ onClick, ...props }: Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link {...props} href="/" onClick={(e) => {
      onClick?.(e);
      const newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
      if (newTab || location.pathname !== "/") return;
      e.preventDefault();
      if (location.hash) history.replaceState(null, "", "/");
      scrollTo({ top: 0 }); // Smooth, from scroll-behavior in parts.css, like "Back to top" in the footer
    }} />
  );
}
