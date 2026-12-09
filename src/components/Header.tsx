"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mail, Menu, MessageCircle, X, Send } from "lucide-react";
import { nav, site } from "@/config/site";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSelector } from "./LanguageSelector";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const current = (href: string) => pathname === href ||
    (href === "/account-owners" && ["/", "/taskers", "/accessibility"].includes(pathname)) ||
    (href === "/ai-teams" && ["/catalogue", "/pricing", "/ratings", "/trust-safety"].includes(pathname));
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); buttonRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="container mm-header-row flex h-[4.5rem] items-center justify-between gap-2 sm:gap-4">
        {/* Logo */}
        <Link href="/" className="group inline-flex items-center gap-2.5 rounded no-underline py-1 shrink-0" aria-label={`${site.name} home`}>
          <Logo size={34} />
          <span className="text-sm sm:text-lg font-bold tracking-tight text-ink">
            {site.name}
          </span>
        </Link>

        {/* Desktop nav — 5 links, shown at lg+ */}
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((item) => {
              const active = current(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap rounded px-3 py-2 text-sm font-medium transition-colors hover:text-ink hover:bg-surface ${
                      active
                        ? "text-ink font-semibold underline decoration-ink decoration-2 underline-offset-8"
                        : "text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <ThemeToggle />
          <a href={site.telegram.hub} className="mm-header-telegram" aria-label="Chat with Middlemen on Telegram" title="Chat on Telegram">
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" /><span className="hidden min-[430px]:inline">Chat on Telegram</span>
          </a>
          {/* Mobile menu toggle */}
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-line xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="border-t border-line bg-bg xl:hidden">
        <ul className="container flex flex-col py-2">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current(item.href) ? "page" : undefined}
                className="block rounded px-3 py-3 text-base font-medium text-ink no-underline hover:bg-surface"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-3 grid gap-2 pb-3 border-t border-line pt-3">
            <a href={site.telegram.hub} className="mm-header-telegram justify-center">
              <Send className="h-4 w-4" aria-hidden="true" /> Chat on Telegram
            </a>
            <a href={site.whatsapp.hub} className="mm-header-contact justify-center">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
            </a>
            <a href={`mailto:${site.email.hello}`} className="mm-header-contact justify-center">
              <Mail className="h-4 w-4" aria-hidden="true" /> Email Middlemen
            </a>
              <div className="flex justify-center pt-1">
              <LanguageSelector />
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
}
