import type { ReactNode } from "react";

export function TaskingBackdrop({ eyebrow, title, description, image = "review", main = false, children }: {
  eyebrow: string;
  title: string;
  description: string;
  image?: "review" | "owners" | "remote" | "about" | "accessibility" | "catalogue" | "trust";
  main?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`mm-tasking-backdrop mm-backdrop-${image}${main ? " mm-backdrop-home" : ""}`}>
      <div className="container">
        <div className="mm-backdrop-content">
          <p className="mm-kicker">{eyebrow}</p>
          <h1 className="mm-landing-title">{title}</h1>
          <p className="mm-landing-summary">{description}</p>
          {children && <div className="mm-backdrop-actions">{children}</div>}
        </div>
      </div>
    </section>
  );
}
