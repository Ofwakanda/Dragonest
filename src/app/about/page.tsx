import Link from "next/link";
import { FinalCta, PageHero, Section } from "@/components/ui";
import { TaskingPhoto } from "@/components/TaskingPhoto";
import { photos, site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Middlemen | Disability-inclusive AI tasking",
  description: "Why Middlemen puts disabled and neurodivergent reviewers at the centre of AI tasking and checks what platforms allow before work starts.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Middlemen" title="Making room for disabled reviewers in AI tasking"
        subhead="Middlemen exists to make AI review work easier to access. We focus on what people can do well and what they need to do it."
        media={<TaskingPhoto {...photos.homeHero} priority caption="AI review at a wheelchair-accessible workstation." />}>
        <Link href="/accessibility" className="btn-accent">Accessibility and accommodations</Link>
      </PageHero>
      <Section id="mission" title="What this looks like in practice">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-muted">
            <p>Checking an answer for accuracy or catching a mislabeled image is skilled work. Having to use a mouse, learn from uncaptioned videos, or rush through instructions shouldn’t be the measure of that skill.</p>
            <p>We ask what makes a task usable and what the platform can support: keyboard access, written instructions, captions, or pacing. People can ask without sharing a diagnosis.</p>
            <Link href="/taskers" className="link inline-block">See what taskers do</Link>
          </div>
          <TaskingPhoto {...photos.accessTools} caption="A reviewer at work with alternative input tools." />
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
