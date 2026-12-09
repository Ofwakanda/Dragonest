import Link from "next/link";
import { FinalCta, Section, Steps } from "@/components/ui";
import { PathNav } from "@/components/PathNav";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { money, pricing, site } from "@/config/site";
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
          <a className="mm-hero-primary" href={site.telegram.hub}>Ask about coaching on Telegram</a>
          <Link href="#coaching-pricing" className="mm-hero-telegram">See coaching pricing</Link>
        </div>
      </TaskingBackdrop>
      <PathNav audience="owners" />
      <Section id="coaching-pricing" eyebrow="One-to-one live coaching" title="Live coaching pricing">
        <div className="card max-w-2xl">
          <p className="text-4xl font-bold text-ink">{money(pricing.liveCoaching.price)} USD</p>
          <p className="mt-2 font-semibold">{pricing.liveCoaching.minutes} minutes for one project</p>
          <p className="mt-3 text-muted">Work through your questions with a guide over a voice call. Screen sharing is optional and only used when the platform permits it. If you have more than one project, tell us which one you want to focus on.</p>
          <a className="btn-accent mt-5 inline-flex" href={site.telegram.hub}>Ask about a coaching session on Telegram</a>
        </div>
      </Section>
      <Section id="signup-help" tone="tint" eyebrow="New to AI tasking?" title="No AI tasking account? Get help applying today."
        intro="Message Middlemen for signup guidance on Outlier or another AI tasking platform. We’ll point you to the official signup page and talk you through what to expect.">
        <p className="max-w-3xl text-muted">You create and verify your own account. The platform decides whether to accept you. Don’t send passwords, one-time codes or identity documents in chat.</p>
        <a className="btn-accent mt-5 inline-flex" href={site.telegram.hub}>Get Outlier and other signup help on Telegram</a>
      </Section>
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
