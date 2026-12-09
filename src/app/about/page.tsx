import Link from "next/link";
import { FinalCta, PageHero, Section } from "@/components/ui";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Middlemen",
  description: "AI task support with accessible ways to participate.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Middlemen" title="Support for AI tasks"
        subhead="Middlemen helps with AI tasks where the work and the platform allow it." />
      <Section id="how-we-work" title="Keep control of your account">
        <p className="max-w-3xl text-muted">We explain what help we can provide before any work begins. We don’t take over personal accounts or ask for login details.</p>
        <Link href="/catalogue" className="link mt-4 inline-block">Explore AI services</Link>
      </Section>
      <Section id="access" tone="tint" title="Make it easier to participate">
        <p className="max-w-3xl text-muted">Disabled and neurodivergent reviewers bring expertise to the work. Tell us what would make a task or instruction usable for you. You don’t need to disclose a diagnosis.</p>
        <Link href="/accessibility" className="link mt-4 inline-block">Accessibility and accommodations</Link>
      </Section>
      <FinalCta title="Talk to Middlemen" body="Reach us directly by Telegram or email." primary={{ href: site.telegram.hub, label: "Chat on Telegram" }} secondary={{ href: `mailto:${site.email.hello}`, label: "Email Middlemen" }} />
    </>
  );
}
