"use client";

import type { ReactNode } from "react";
import { ButtonLink, type ButtonVariant } from "@/components/ui/button";
import { chooseService } from "@/lib/choose-service";

/** Goes to the contact form with the service already selected. */
export function ServiceCta({ service, variant, children }: { service: string; variant?: ButtonVariant; children: ReactNode }) {
  return (
    <ButtonLink href="#contact" variant={variant} onClick={() => chooseService(service)}>
      {children}
    </ButtonLink>
  );
}
