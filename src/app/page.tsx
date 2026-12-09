import Link from "next/link";
import { photos, site } from "@/config/site";
import { vettingSteps } from "@/config/tasking";
import { ArrowRight, Mail, Send } from "lucide-react";
import { TaskingPhoto } from "@/components/TaskingPhoto";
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
      <section className="mm-landing-hero">
        <div className="container mm-landing-grid">
          <div className="space-y-5">
            <p className="mm-kicker">Middlemen · Disability-inclusive tasking</p>
            <h1 className="mm-landing-title">AI tasking that includes disabled reviewers.</h1>
            <p className="mm-landing-summary">Need help with AI tasks? We check if your platform allows a reviewer to help and tell you what’s possible before anyone starts.</p>
            <div className="flex flex-wrap items-center gap-3">
              <a href={site.telegram.hub} className="mm-hero-primary"><Send className="h-4 w-4" aria-hidden="true" /> Chat on Telegram</a>
              <a href={`mailto:${site.email.hello}`} className="mm-hero-telegram"><Mail className="h-4 w-4" aria-hidden="true" /> Email us</a>
            </div>
            <Link href="/account-owners" className="mm-hero-email inline-flex items-center gap-2 text-sm">See how platform vetting works <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <TaskingPhoto {...photos.homeHero} priority caption="A wheelchair user reviewing AI outputs at an adjustable desk." />
        </div>
      </section>
      <Section id="how" eyebrow="For account owners" title="We check first. You decide what happens next.">
        <div className="grid gap-4 md:grid-cols-3">{vettingSteps.map(({ icon: Icon, title, body }, index) => (
          <article key={title} className="card mm-step-card">
            <div className="flex items-center justify-between"><Icon className="h-6 w-6 text-accent-ink" aria-hidden="true" /><span className="mm-card-label" aria-hidden="true">0{index + 1}</span></div>
            <h3 className="mt-3 text-lg font-semibold">{title}</h3><p className="mt-2 text-muted">{body}</p>
          </article>
        ))}</div>
        <p className="mt-5 text-sm text-muted">We never ask for your password, one-time codes, or a logged-in session.</p>
      </Section>
      <Section id="accessible-tasking" tone="tint" eyebrow="For disabled and neurodivergent taskers" title="The way you work should work for you.">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <TaskingPhoto {...photos.accessTools} caption="A reviewer uses a trackball and a high-contrast keyboard." />
          <div className="space-y-4 text-muted">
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
      <Section id="work-types" eyebrow="The work" title="What AI taskers do">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="card"><h3 className="font-semibold">Review AI answers</h3><p className="mt-2 text-muted">Check whether an answer follows the instructions.</p></article>
          <article className="card"><h3 className="font-semibold">Check data labels</h3><p className="mt-2 text-muted">Catch mistakes where labels don’t match the examples.</p></article>
          <article className="card"><h3 className="font-semibold">Test workflows</h3><p className="mt-2 text-muted">Find steps where an AI tool makes the wrong choice.</p></article>
        </div>
      </Section>
      <Section id="contact" tone="tint" eyebrow="Direct contact" title="Reach the Middlemen team">
        <div className="flex flex-wrap gap-3">
          <a href={site.telegram.hub} className="btn-accent inline-flex items-center gap-2"><Send className="h-4 w-4" aria-hidden="true" /> Chat on Telegram</a>
          <a href={`mailto:${site.email.hello}`} className="mm-header-contact"><Mail className="h-4 w-4" aria-hidden="true" /> {site.email.hello}</a>
        </div>
      </Section>
    </>
  );
}
