import Link from "next/link";
import Image from "next/image";
import { photos, site } from "@/config/site";
import { ArrowRight, ClipboardCheck, FileSearch, Mail, Send, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Task Support",
  description: "Get help with AI tasks. Middlemen checks what your platform allows. Keep your account and login details private.",
  path: "/",
});

const steps = [
  { icon: ClipboardCheck, title: "Tell us what you need", body: "Tell us the type of task you need help with." },
  { icon: FileSearch, title: "We check what’s allowed", body: "We check the platform’s rules before agreeing to work." },
  { icon: ShieldCheck, title: "Know what happens next", body: "We tell you what we can help with and agree on the next step." },
];

export default function Home() {
  return (
    <>
      <section className="mm-landing-hero">
        <div className="container mm-landing-grid">
          <div className="space-y-6">
            <p className="mm-kicker">Middlemen · AI task support</p>
            <h1 className="mm-landing-title">Can we handle<br className="hidden sm:block" /> your AI tasks?</h1>
            <p className="mm-landing-summary">Get help with AI tasks when your platform allows it. You keep control of your account.</p>
            <div className="flex flex-wrap items-center gap-3">
              <a href={site.telegram.hub} className="mm-hero-primary"><Send className="h-4 w-4" aria-hidden="true" /> Chat on Telegram</a>
              <Link href="#how" className="mm-hero-telegram">How it works <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <p className="text-sm text-[#ccd5c9]">Prefer email? <a href={`mailto:${site.email.hello}`} className="mm-hero-email">Email Middlemen</a>. No passwords, verification codes, or account access needed.</p>
            <Link href="/accessibility" className="mm-hero-email inline-flex items-center gap-2 text-sm">Accessibility and accommodations <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <figure className="mm-work-photo">
            <div className="relative aspect-[3/2]">
              <Image src={photos.homeHero.src} alt={photos.homeHero.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <figcaption>Comparing AI outputs at an accessible workstation <span>Illustrative image</span></figcaption>
          </figure>
        </div>
      </section>
      <Section id="how" eyebrow="How it works" title="How Middlemen helps with AI tasks">
        <div className="grid gap-4 md:grid-cols-3">{steps.map(({ icon: Icon, title, body }, index) => (
          <article key={title} className="card mm-step-card"><div className="flex items-center justify-between"><Icon className="h-6 w-6 text-accent-ink" aria-hidden="true" /><span className="mm-card-label" aria-hidden="true">0{index + 1}</span></div><h3 className="mt-3 text-lg font-semibold">{title}</h3><p className="mt-2 text-muted">{body}</p></article>
        ))}</div>
      </Section>
      <Section id="work-types" tone="tint" eyebrow="The work" title="What we can help with">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="mm-review-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="mm-card-label">Examples</p><span className="mm-card-label">AI task support</span>
            </div>
            <h2>Review and quality checks</h2>
            <dl>
              <div><dt><span aria-hidden="true">01</span> AI answers</dt><dd>Check whether a model’s answer follows the instructions.</dd></div>
              <div><dt><span aria-hidden="true">02</span> Data labels</dt><dd>Check that labels match the examples and rules.</dd></div>
              <div><dt><span aria-hidden="true">03</span> Workflows</dt><dd>Find steps where an AI tool makes the wrong choice.</dd></div>
            </dl>
          </div>
          <div className="space-y-4 text-muted">
            <p>We don’t take over accounts or complete individual assessments.</p>
            <p>Disabled and neurodivergent reviewers belong in this work. Ask about keyboard-friendly tools, written instructions, or pacing before you start.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/catalogue" className="link">Explore the work we review</Link>
              <Link href="/accessibility" className="link">Accessibility support</Link>
            </div>
          </div>
        </div>
      </Section>
      <Section id="contact" eyebrow="Direct contact" title="Contact Middlemen">
        <div className="mm-contact-block">
          <div className="flex flex-wrap gap-3">
            <a href={site.telegram.hub} className="btn-accent inline-flex items-center gap-2"><Send className="h-4 w-4" aria-hidden="true" /> Chat on Telegram</a>
            <a href={`mailto:${site.email.hello}`} className="mm-header-contact"><Mail className="h-4 w-4" aria-hidden="true" /> {site.email.hello}</a>
          </div>
        </div>
      </Section>
    </>
  );
}
