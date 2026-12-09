import Link from "next/link";
import { FinalCta, Section } from "@/components/ui";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Middlemen | Disability-inclusive AI tasking",
  description: "Middlemen helps beginners, including disabled and neurodivergent reviewers, get started with AI tasking and set up their own accounts.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <TaskingBackdrop image="about" eyebrow="About Middlemen" title="Making room for disabled reviewers in AI tasking"
        description="Middlemen exists to make AI review work easier to access. We focus on what people can do well and what they need to do it.">
        <a href={site.telegram.hub} className="mm-hero-primary">Ask Middlemen about signup</a>
        <Link href="/accessibility" className="mm-hero-telegram">Accessibility and accommodations</Link>
      </TaskingBackdrop>
      <Section id="onboarding" eyebrow="Signup support" title="New to AI tasking? We can help you onboard." tone="tint">
        <div className="max-w-3xl space-y-4 text-muted">
          <p>Middlemen helps beginners, including disabled and neurodivergent people, get started on AI tasking platforms. We point you to the official signup page, walk you through what you’ll need, and explain what to expect.</p>
          <p>You create and verify your own account. The platform decides whether to accept your application. We never ask for your password, verification codes, or identity documents.</p>
        </div>
      </Section>
      <Section id="mission" title="What this looks like in practice">
        <div className="max-w-3xl">
          <div className="space-y-4 text-muted">
            <p>Checking an answer for accuracy or catching a mislabeled image is skilled work. Having to use a mouse, learn from uncaptioned videos, or rush through instructions shouldn’t be the measure of that skill.</p>
            <p>We ask what makes a task usable and what the platform can support: keyboard access, written instructions, captions, or pacing. People can ask without sharing a diagnosis.</p>
            <Link href="/taskers" className="link inline-block">See what taskers do</Link>
          </div>
        </div>
      </Section>
      <Section id="vetting" tone="tint" title="What we do when a client asks for help">
        <p className="max-w-3xl text-muted">Our team vets the request against the platform’s rules and asks the platform for written clarification if needed. We explain what’s permitted and how to proceed, if there’s an approved way for a reviewer to join. No personal login or assessment is handed over.</p>
        <Link href="/account-owners" className="link mt-4 inline-block">See the vetting process</Link>
      </Section>
      <FinalCta title="Contact Middlemen" body="Speak to the team directly." primary={{ href: site.telegram.hub, label: "Chat on Telegram" }} secondary={{ href: `mailto:${site.email.hello}`, label: "Email Middlemen" }} />
    </>
  );
}
