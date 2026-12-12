"use client";

import type { ReactNode } from "react";
import { chooseService } from "@/lib/choose-service";

/** Goes to the contact form with the service already selected. */
export function ServiceLink({ service, className, children }: { service: string; className?: string; children: ReactNode }) {
  return (
    <a href="#contact" className={className} onClick={() => chooseService(service)}>
      {children}
    </a>
  );
}
