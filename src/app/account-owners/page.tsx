import Link from "next/link";
import { FinalCta, PageHero, Section, Steps } from "@/components/ui";
import { TaskingPhoto } from "@/components/TaskingPhoto";
import { photos, site } from "@/config/site";
import { vettingSteps } from "@/config/tasking";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "For Account Owners | What Your Platform Allows",
  description: "Ask Middlemen whether your AI tasking platform allows help from an outside reviewer. We check the rules and tell you what is permitted.",
  path: "/account-owners",
});

export default function AccountOwners() {
  return (
    <>
      <PageHero eyebrow="For account owners" title="Can someone help with your AI tasks?"
        subhead="It depends on your platform. Middlemen vets the request and tells you whether a reviewer can help and how to arrange it."
        media={<TaskingPhoto {...photos.reviewDesk} priority caption="A reviewer checks material across two screens." />}>
        <div className="flex flex-wrap gap-3">
          <a className="btn-accent" href={site.telegram.hub}>Chat on Telegram</a>
          <Link href="#vetting" className="btn-secondary">See what we check</Link>
        </div>
      </PageHero>
      <Section id="vetting" title="How we vet a request">
        <Steps steps={vettingSteps.map(({ title, body }) => ({ title, body }))} />
      </Section>
      <Section id="approved-access" tone="tint" title="No login handover">
        <p className="max-w-3xl text-muted">Where the platform permits outside help, we only proceed using a method it authorizes, such as a named team invitation. We don’t use your sign-in, handle individual assessments, or proceed if permission is unclear.</p>
      </Section>
      <FinalCta title="Ask our team" body="Start with the name of your platform and the kind of work. No form or private account details." primary={{ href: site.telegram.hub, label: "Chat on Telegram" }} secondary={{ href: `mailto:${site.email.hello}`, label: "Email Middlemen" }} />
    </>
  );
}
