import Image from "next/image";
import { Captions, Clock, Keyboard, Mail, ScrollText } from "lucide-react";
import { FeatureGrid, PageHero, Section } from "@/components/ui";
import { photos, site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Accessibility and Accommodation Requests",
  description: "Ask Middlemen about access needs for AI review work and private practice. No diagnosis or medical records needed.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <>
      <PageHero eyebrow="Accessibility" title="AI review work should be accessible"
        subhead="Disabled and neurodivergent reviewers bring expertise to this work. Tell us what would help you review, practice, or get in touch. You don’t need to share a diagnosis."
        media={<figure className="overflow-hidden rounded-card border border-line bg-surface">
          <div className="relative aspect-[3/2]">
            <Image src={photos.accessTools.src} alt={photos.accessTools.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">Illustration of an AI review setup with alternative input tools.</figcaption>
        </figure>}>
        <a href={`mailto:${site.email.access}`} className="btn-accent inline-flex items-center gap-2"><Mail aria-hidden="true" className="h-4 w-4" /> Email accessibility support</a>
      </PageHero>
      <Section id="support" title="Ways we can discuss supporting you" intro="What works depends on the project and the platform’s tools. We’ll explain what we can support before you start.">
        <FeatureGrid items={[
          { icon: Keyboard, title: "Keyboard or screen reader", body: "Tell us which device or assistive technology you use so we can check whether it works with the task interface." },
          { icon: Captions, title: "Captions or written instructions", body: "Ask for a transcript, written instructions, or a written follow-up instead of relying on a video or call." },
          { icon: ScrollText, title: "Clear steps and examples", body: "Ask for a short checklist, worked example, or practice task before starting." },
          { icon: Clock, title: "Pacing and breaks", body: "Ask about shorter sessions, breaks, or extra time. We’ll flag any time limits we can’t change." },
        ]} />
      </Section>
      <Section id="principles" tone="tint" title="Tell us what helps, not your diagnosis">
        <p className="max-w-3xl text-muted">Share only the changes you need, such as a text version of a video, more time for a practice case, or a way to complete a task without a mouse. Please don’t send medical records, login details, or identity documents.</p>
      </Section>
      <Section id="request" title="Ask for an accommodation or report a barrier">
        <p className="mb-4 text-muted">Email <a className="link" href={`mailto:${site.email.access}`}>{site.email.access}</a>. If you’re reporting a barrier on the website, tell us the page and what you were trying to do.</p>
        <p className="text-sm text-muted">You can use the form-free email route for accessibility questions. General enquiries can go straight to <a className="link" href={site.telegram.hub}>Middlemen on Telegram</a>.</p>
      </Section>
    </>
  );
}
