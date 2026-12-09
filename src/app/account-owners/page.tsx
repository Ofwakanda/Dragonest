import Link from "next/link";
import { FinalCta, Section, Steps } from "@/components/ui";
import { PathNav } from "@/components/PathNav";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { site } from "@/config/site";
import { vettingSteps } from "@/config/tasking";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Live AI Task Guidance for Account Owners",
  description: "Get live AI task guidance over a voice call, with optional screen sharing where allowed. You stay in control and do the work yourself.",
  path: "/account-owners",
});

export default function AccountOwners() {
  return (
    <>
      <TaskingBackdrop image="owners" eyebrow="For account owners" title="Get live guidance on AI tasks"
        description="Talk through the task with a guide on a voice call. If the platform permits screen sharing and you choose to share, we can explain what you’re seeing while you work.">
        <div className="flex flex-wrap gap-3">
          <a className="mm-hero-primary" href={site.telegram.hub}>Chat on Telegram</a>
          <Link href="#vetting" className="mm-hero-telegram">See what we check</Link>
        </div>
      </TaskingBackdrop>
      <PathNav audience="owners" />
      <Section id="vetting" title="How we vet a request">
        <Steps steps={vettingSteps.map(({ title, body }) => ({ title, body }))} />
      </Section>
      <Section id="approved-access" tone="tint" title="No login handover">
        <p className="max-w-3xl text-muted">You decide what to share and can stop sharing at any time. Keep passwords, verification codes, and private account details off-screen. We don’t take remote control, use your login, complete tasks for you, or help with individual assessments.</p>
      </Section>
      <FinalCta title="Ask our team" body="Start with the name of your platform and the kind of work. No form or private account details." primary={{ href: site.telegram.hub, label: "Chat on Telegram" }} secondary={{ href: `mailto:${site.email.hello}`, label: "Email Middlemen" }} />
    </>
  );
}
