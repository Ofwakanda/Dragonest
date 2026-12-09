import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { Captions, Clock, Keyboard, Mail, ScrollText } from "lucide-react";
import { FeatureGrid, Section } from "@/components/ui";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Accessibility and Accommodation Requests",
  description: "Ask Middlemen about access needs for AI review work and private practice. No diagnosis or medical records needed.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <>
      <TaskingBackdrop image="accessibility" eyebrow="Accessibility" title="AI review work should be accessible"
        description="Disabled and neurodivergent reviewers bring expertise to this work. Tell us what would help you review, practice, or get in touch. You don’t need to share a diagnosis.">
        <a href={`mailto:${site.email.access}`} className="mm-hero-primary inline-flex items-center gap-2"><Mail aria-hidden="true" className="h-4 w-4" /> Email accessibility support</a>
      </TaskingBackdrop>
      <section className="mm-practice-story mm-practice-access" aria-labelledby="practice-access-heading">
        <div className="container mm-practice-grid">
          <div className="mm-practice-copy">
            <p className="mm-kicker">What can help</p>
            <h2 id="practice-access-heading">Clear instructions. Time to read them.</h2>
            <p>The practice screen separates the rule from the case, so learners can read one thing at a time.</p>
            <p>Ask about written guidance, captions, keyboard access, or pacing. We check what each task and platform can support.</p>
          </div>
          <figure className="mm-practice-frame">
            <img src="/images/middlemen-simulator-mobile.webp" width={352} height={462} loading="lazy" decoding="async" alt="Middlemen simulator on mobile, with the review guideline above the case and evidence." />
            <figcaption>Middlemen simulator on mobile. Fictional practice case.</figcaption>
          </figure>
        </div>
      </section>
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
