"use client";

import { useEffect, useRef } from "react";
import { Headphones, Mail, Send, X } from "lucide-react";
import { site } from "@/config/site";

export function openCustomerCare() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-customer-care"));
  }
}

export function CustomerCareModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const support = useRef<HTMLButtonElement>(null);

  function show() {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }

  useEffect(() => {
    window.addEventListener("open-customer-care", show);
    return () => window.removeEventListener("open-customer-care", show);
  }, []);

  return (
    <>
      <aside aria-label="Customer support" className="fixed bottom-5 right-5 z-50 pointer-events-auto">
        <button
          type="button"
          ref={support}
          onClick={show}
          className="flex items-center gap-1.5 rounded border border-line bg-surface px-3 py-2 text-xs font-medium text-muted shadow-sm hover:border-line-strong hover:text-ink transition-colors"
        >
          <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
          Support
        </button>
      </aside>
      <dialog
        ref={dialog}
        aria-labelledby="care-modal-title"
        className="m-auto w-[calc(100%_-_2rem)] max-w-md rounded-2xl border border-line-strong bg-surface p-5 text-ink shadow-2xl backdrop:bg-black/70 sm:p-6"
        onClose={() => support.current?.focus()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="care-modal-title" className="text-xl font-bold tracking-tight">Contact Middlemen</h2>
            <p className="mt-1 text-sm text-muted">Contact Middlemen for help. Please don’t send login details.</p>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line hover:bg-bg"
            aria-label="Close support"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-5 grid gap-3">
          <a href={site.telegram.hub} className="mm-header-telegram">
            <Send className="h-4 w-4" aria-hidden="true" /> Chat on Telegram
          </a>
          <a href={`mailto:${site.email.hello}`} className="mm-header-contact">
            <Mail className="h-4 w-4" aria-hidden="true" /> Email Middlemen
          </a>
        </div>
      </dialog>
    </>
  );
}
