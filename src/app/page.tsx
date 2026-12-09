import Link from "next/link";
import { money, pricing, site } from "@/config/site";
import { vettingSteps } from "@/config/tasking";
import { ArrowRight, Mail, MessageCircle, Send } from "lucide-react";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { SimulatorComingSoon } from "@/components/SimulatorComingSoon";
import { PathNav } from "@/components/PathNav";
import { Section } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Accessible AI Tasking & Platform Vetting",
  description: "Middlemen helps disabled and neurodivergent reviewers participate in AI tasking. We check what platforms allow before any work starts.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <TaskingBackdrop main eyebrow="Middlemen · Disability-inclusive tasking"
        title="AI tasking that includes disabled reviewers."
        description="Learn how to do AI tasks with live guidance over a voice call. If your platform allows it, you can choose to share your screen so we can walk you through the steps.">
        <div className="flex flex-wrap items-center gap-3">
          <a href={site.telegram.hub} className="mm-hero-primary"><Send className="h-4 w-4" aria-hidden="true" /> Chat on Telegram</a>
          <a href={site.whatsapp.hub} className="mm-hero-telegram"><MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp</a>
          <a href={`mailto:${site.email.hello}`} className="mm-hero-telegram"><Mail className="h-4 w-4" aria-hidden="true" /> Email us</a>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#e8f0e4]">
          Taskers based in Austria, Canada, and the UK are ready to guide you. You stay in control of your account and do the work yourself.
        </p>
        <Link href="/account-owners#coaching-pricing" className="mm-hero-email inline-flex items-center gap-2 text-sm">Live AI task coaching from {money(pricing.liveCoaching[0].price)} USD <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        <Link href="/account-owners#signup-help" className="mm-hero-email inline-flex items-center gap-2 text-sm">No account yet? Get signup help <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        <Link href="/ai-teams" className="mm-hero-email inline-flex items-center gap-2 text-sm">Hiring reviewers for an AI team? <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </TaskingBackdrop>
      <PathNav audience="owners" />
      <Section id="how" eyebrow="For account owners" title="We check first. You decide what happens next.">
        <div className="mm-flow-vetting"><div className="grid gap-4 md:grid-cols-3">{vettingSteps.map(({ icon: Icon, title, body }, index) => (
          <article key={title} className="card mm-step-card">
            <div className="flex items-center justify-between"><Icon className="h-6 w-6 text-accent-ink" aria-hidden="true" /><span className="mm-card-label" aria-hidden="true">0{index + 1}</span></div>
            <h3 className="mt-3 text-lg font-semibold">{title}</h3><p className="mt-2 text-muted">{body}</p>
          </article>
        ))}</div>
        <p className="mm-flow-vetting-note">We never ask for your password, one-time codes, or a logged-in session.</p>
        </div>
      </Section>
      <Section id="accessible-tasking" tone="tint" eyebrow="For disabled and neurodivergent taskers" title="The way you work should work for you.">
        <div className="mm-tasking-panel mm-flow-access">
          <div className="space-y-4 mm-tasking-panel-copy">
            <p>Attention to detail and good judgment matter in AI review. Using assistive technology or working at a different pace doesn’t change that.</p>
            <p>Tell us what you need to do the work: keyboard navigation, written instructions, captions, or a different pace. We’ll check what the task and platform can support. No diagnosis needed.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/taskers" className="link">For AI taskers</Link>
              <Link href="/accessibility" className="link">Accessibility and accommodations</Link>
              <Link href="/about" className="link">About Middlemen</Link>
            </div>
          </div>
        </div>
      </Section>
      <Section id="work-types" eyebrow="Coaching topics" title="What you can learn to do">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="mm-flow-work mm-flow-review"><div><h3>Review AI answers</h3><p>Check whether an answer follows the instructions.</p></div></article>
          <article className="mm-flow-work mm-flow-labels"><div><h3>Check data labels</h3><p>Catch mistakes where labels don’t match the examples.</p></div></article>
          <article className="mm-flow-work mm-flow-test"><div><h3>Test workflows</h3><p>Find steps where an AI tool makes the wrong choice.</p></div></article>
        </div>
        <Link href="/training" className="link mt-5 inline-flex items-center gap-2">See the planned training skills <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </Section>
      <SimulatorComingSoon />
      <Section id="contact" tone="tint" eyebrow="Direct contact" title="Reach the Middlemen team">
        <div className="flex flex-wrap gap-3">
          <a href={site.telegram.hub} className="btn-accent inline-flex items-center gap-2"><Send className="h-4 w-4" aria-hidden="true" /> Chat on Telegram</a>
          <a href={site.whatsapp.hub} className="mm-header-contact"><MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp</a>
          <a href={`mailto:${site.email.hello}`} className="mm-header-contact"><Mail className="h-4 w-4" aria-hidden="true" /> {site.email.hello}</a>
        </div>
      </Section>
    </>
  );
}
