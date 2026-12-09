import Image from "next/image";
import Link from "next/link";
import { FinalCta, Section, Steps } from "@/components/ui";
import { PathNav } from "@/components/PathNav";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { money, pricing, site } from "@/config/site";
import { vettingSteps } from "@/config/tasking";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Live AI Task Coaching | One-to-One Generalist Help",
  description: "Get live one-to-one AI task coaching for a generalist project. Review instructions, practice an allowed example, and get a checklist. Sessions from $59 USD.",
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
      <Section id="coaching-pricing" eyebrow="One-to-one live coaching" title="Generalist AI task coaching"
        intro="Pick one project. We’ll talk through the guidelines, practice with an allowed example, and leave you with a short checklist.">
        <div className="mm-service-photo mm-service-coaching mm-coach-stage">
          <div className="mm-coach-offers">
            <div className="grid gap-4 sm:grid-cols-2">
              {pricing.liveCoaching.map(({ minutes, price }) => (
                <div key={minutes} className="mm-offer-panel">
                  <p className="text-3xl font-bold">{money(price)} USD</p>
                  <p className="mt-2 font-semibold">{minutes} minutes for one project</p>
                </div>
              ))}
            </div>
            <p className="mm-service-note">Voice coaching with optional screen sharing where your platform permits it. You stay in control and do the work yourself.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="mm-hero-primary" href={site.telegram.hub}>Ask about a coaching session on Telegram</a>
              <a className="mm-hero-telegram" href={site.whatsapp.hub}>Ask about coaching on WhatsApp</a>
            </div>
          </div>
          <Image className="mm-coach-character" src="/images/middlemen-3d-coach.webp"
            width={760} height={1140} unoptimized
            alt="A 3D illustration of a coach wearing a shirt that reads AI Training." />
        </div>
      </Section>
      <Section id="signup-help" tone="tint" eyebrow="New to AI tasking?" title="No AI tasking account? Get help applying today."
        intro="Message Middlemen for signup guidance on Outlier or another AI tasking platform.">
        <div className="mm-service-photo mm-service-signup">
          <div className="max-w-lg">
            <p>We’ll point you to the official signup page and explain what to expect. You create and verify your own account. The platform decides whether to accept you.</p>
            <p className="mt-3">Don’t send passwords, one-time codes or identity documents in chat.</p>
            <a className="mm-hero-primary mt-5 inline-flex" href={site.telegram.hub}>Get Outlier and other signup help on Telegram</a>
          </div>
        </div>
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
