"use client";

import { useRef, type KeyboardEvent } from "react";

/**
 * Arrow-key movement for tab lists. Left and right follow the reading
 * direction, so "next" is the left arrow in Arabic.
 */
export function useRoving(count: number, onSelect: (index: number) => void) {
  const items = useRef<(HTMLElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>, index: number) => {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const next = rtl ? "ArrowLeft" : "ArrowRight";
    const prev = rtl ? "ArrowRight" : "ArrowLeft";

    let target: number;
    if (event.key === next || event.key === "ArrowDown") target = (index + 1) % count;
    else if (event.key === prev || event.key === "ArrowUp") target = (index - 1 + count) % count;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = count - 1;
    else return;

    event.preventDefault();
    onSelect(target);
    items.current[target]?.focus();
  };

  const register = (index: number) => (node: HTMLElement | null) => {
    items.current[index] = node;
  };

  return { onKeyDown, register };
}
