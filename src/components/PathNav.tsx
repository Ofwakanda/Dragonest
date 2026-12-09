import Link from "next/link";
import { site } from "@/config/site";

const paths = {
  owners: [
    { href: "/#how", label: "How coaching works" },
    { href: "/account-owners#coaching-pricing", label: "Coaching pricing" },
    { href: site.telegram.hub, label: "Outlier & other signup help on Telegram" },
    { href: "/account-owners#approved-access", label: "Account privacy" },
    { href: "/accessibility", label: "Accessibility" },
    { href: "/training", label: "Course & simulator" },
    { href: "/#contact", label: "Contact" },
  ],
  teams: [
    { href: "/ai-teams#services", label: "Services" },
    { href: "/ai-teams#quality", label: "Quality & samples" },
    { href: "/ai-teams#data", label: "Security & NDA" },
    { href: "/ai-teams#pilots", label: "Pilots & pricing" },
    { href: "/ai-teams#questions", label: "FAQ" },
    { href: "/ai-teams#team-contact", label: "Contact" },
  ],
} as const;

export function PathNav({ audience }: { audience: keyof typeof paths }) {
  return (
    <nav className="mm-path-nav border-b border-line bg-surface" aria-label={audience === "teams" ? "AI team sections" : "Account owner sections"}>
      <ul className="container flex flex-wrap items-center gap-x-6 gap-y-1 py-3">
        {paths[audience].map(({ href, label }) => (
          <li key={href}><Link href={href} className="inline-flex min-h-10 items-center text-sm font-semibold text-ink underline-offset-4 hover:underline">{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
