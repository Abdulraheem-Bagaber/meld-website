"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { Wordmark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { LanguageLink } from "@/components/ui/language-link";
import type { Dictionary, Locale } from "@/content";

const items = [
  ["solutions", "#solutions"],
  ["services", "#services"],
  ["why", "#why"],
  ["process", "#process"],
] as const;

export function Header({ nav, a11y, locale, brandName }: { nav: Dictionary["nav"]; a11y: Dictionary["a11y"]; locale: Locale; brandName: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <header className="sticky top-0 z-40 bg-plaster">
      <div className="shell flex h-[4.5rem] items-center gap-3 sm:gap-6">
        <a href={`/${locale}`} aria-label={`${brandName}, ${a11y.home}`} className="-m-2 shrink-0 p-2">
          <Wordmark className="h-7 w-auto sm:h-9" />
        </a>

        <nav aria-label={a11y.mainNav} className="ms-auto hidden lg:block">
          <ul className="type-small flex items-center gap-1">
            {items.map(([key, href]) => (
              <li key={key}>
                <a href={href} className="inline-flex min-h-11 items-center px-3 text-stone transition-colors duration-150 hover:text-oud">
                  {nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-1 sm:gap-2 lg:ms-0 lg:gap-3">
          {/* On the narrowest phones the language link waits in the menu, so the main button always fits. */}
          <LanguageLink locale={locale} label={a11y.switchTo} className="type-small inline-flex min-h-11 items-center px-3 max-[23rem]:hidden" />
          <ButtonLink href="#contact" variant="dark" className="type-small min-h-11! whitespace-nowrap px-4! py-2! max-[23rem]:px-3! sm:px-5! max-sm:[&_svg]:hidden">
            {nav.cta}
          </ButtonLink>
          <button
            type="button"
            className="btn -me-2.5 grid size-11 place-items-center lg:hidden"
            aria-label={a11y.openMenu}
            aria-haspopup="dialog"
            onClick={(event) => {
              // Safari does not focus a clicked button, so closing would lose the place.
              event.currentTarget.focus();
              menu.current?.showModal();
            }}
          >
            <Menu size={26} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label={a11y.mainNav}
        className="menu on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-oud text-plaster"
      >
        <div className="shell flex min-h-full flex-col">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
            <Wordmark className="h-9 w-auto" />
            <button type="button" className="btn -me-2.5 grid size-11 place-items-center" aria-label={a11y.closeMenu} onClick={close}>
              <X size={28} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={a11y.mainNav} className="mt-4">
            <ul>
              {items.map(([key, href]) => (
                <li key={key} className="border-b border-oud-line">
                  <a href={href} onClick={close} className="type-heading flex min-h-16 items-center py-3">
                    {nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 py-8">
            <ButtonLink href="#contact" onClick={close} className="grow">
              {nav.cta}
            </ButtonLink>
            <LanguageLink locale={locale} label={a11y.switchTo} className="inline-flex min-h-12 items-center px-4" />
          </div>
        </div>
      </dialog>
    </header>
  );
}
