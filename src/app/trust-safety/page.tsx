import Link from "next/link";
import { site } from "@/config/site";
import { FinalCta, Section } from "@/components/ui";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Trust & Safety", description: "How Middlemen checks platform permission, reviewer access, and client authorization before working.", path: "/trust-safety" });

export default function TrustSafety() {
  return (
    <>
      <TaskingBackdrop image="trust" eyebrow="Trust & safety" title="Keep control of your accounts" description="Initial enquiries need no account access. We can scope work using approved, redacted examples or an authorized test environment." />
      <Section id="session" title="Before work begins">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="card"><h3 className="font-semibold">Check the platform rules</h3><p className="mt-2 text-muted">Confirm that the work, the reviewers’ locations, and the access method are permitted. Ask for written clarification when needed.</p></article>
          <article className="card"><h3 className="font-semibold">Agree access with the client</h3><p className="mt-2 text-muted">Confirm who needs access, what they can see, and how access will be removed when the work ends.</p></article>
          <article className="card"><h3 className="font-semibold">Never send your login</h3><p className="mt-2 text-muted">We do not ask for passwords, verification codes, or active sessions. Reviewers must use their own approved sign-in.</p></article>
        </div>
      </Section>
      <Section id="ai-team-security" tone="tint" title="Handling data for AI teams">
        <p className="max-w-3xl text-muted">For buyer projects, we agree on a mutual NDA before receiving confidential material. The project also needs an agreed plan for reviewer access, approved tools, data retention and incident notification.</p>
        <Link href="/ai-teams#data" className="link mt-4 inline-block">See the buyer security and NDA requirements</Link>
      </Section>
      <FinalCta title="Contact Middlemen" body="Reach us directly by Telegram or email." primary={{ href: site.telegram.hub, label: "Chat on Telegram" }} secondary={{ href: `mailto:${site.email.hello}`, label: "Email Middlemen" }} />
    </>
  );
}
