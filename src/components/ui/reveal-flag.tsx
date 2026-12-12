"use client";

import type { ReactNode } from "react";
import { useInViewOnce } from "@/lib/use-in-view";

/** Sets data-inview once the item is on screen, so CSS can react to it. */
export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  const [ref, inView] = useInViewOnce<HTMLLIElement>("0px 0px -30% 0px");
  return (
    <li ref={ref} data-inview={inView} className={className}>
      {children}
    </li>
  );
}
