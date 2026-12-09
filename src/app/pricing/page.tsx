import { site } from "@/config/site";
import { FinalCta, PageHero, Section } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "AI Project Pricing", description: "AI evaluation and data quality quotes based on scope, volume, turnaround, and review requirements.", path: "/pricing" });

export default function Pricing() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Review first. Agree on scope and price next." subhead="Tell us what you need checked. We’ll agree on the scope and price with you before work starts." />
      <Section id="calculator" title="What goes into a quote">
        <p className="max-w-2xl text-muted">The quote depends on the work, volume, turnaround and quality checks. If the platform doesn’t allow the arrangement, we’ll tell you before anything starts.</p>
      </Section>
      <FinalCta title="Contact Middlemen" body="Reach us directly by Telegram or email." primary={{ href: site.telegram.hub, label: "Chat on Telegram" }} secondary={{ href: `mailto:${site.email.hello}`, label: "Email Middlemen" }} />
    </>
  );
}
