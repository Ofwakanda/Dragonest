import Link from "next/link";
import { ArrowRight, AudioLines, Bot, CheckSquare, Tags } from "lucide-react";
import { site } from "@/config/site";
import { PathNav } from "@/components/PathNav";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { FeatureGrid, Section, Steps } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "For AI Teams | Human Evaluation & Data Quality",
  description: "Scope a paid pilot for model evaluation, annotation, multimodal review or AI workflow testing. Agree what to check and what evidence you need back.",
  path: "/ai-teams",
});

const questions = [
  { q: "Can you review more than chatbot answers?", a: "Yes. We can discuss text, image, audio or video tasks and workflows that take actions. We confirm language, subject expertise and reviewer capacity before we quote." },
  { q: "Can you work in our tools?", a: "We can scope work in an approved workspace with named access, or review a redacted export. We agree on access and deliverables before project data moves." },
  { q: "Can you source data as well as label it?", a: "Describe the languages, media and audience you need. We’ll assess coverage, consent, permitted uses and what we can actually deliver before accepting the project." },
  { q: "How do you price the work?", a: "After looking at a non-sensitive sample, we quote in USD based on volume, complexity, turnaround and the level of review. We agree on the scope and price before starting." },
];

export default function AiTeamsPage() {
  return (
    <>
      <TaskingBackdrop image="catalogue" eyebrow="For AI teams" title="Human review for AI data and models."
        description="Get clear evidence of where your model, dataset or workflow gets things right and where it fails. Start with a small, scoped pilot.">
        <div className="flex flex-wrap gap-3">
          <Link href="#team-contact" className="mm-hero-primary">Scope a pilot <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href="#quality" className="mm-hero-telegram">See how we check quality</Link>
        </div>
      </TaskingBackdrop>
      <PathNav audience="teams" />
      <Section id="services" eyebrow="What we do" title="Pick what you need checked">
        <FeatureGrid cols={2} items={[
          { icon: Bot, title: "Model evaluation", body: "Compare model answers, check facts and instructions, and record evidence for each decision." },
          { icon: Tags, title: "Data annotation and QA", body: "Label examples, audit existing labels, and flag edge cases or unclear instructions." },
          { icon: AudioLines, title: "Multimodal review and data collection", body: "Ask about image, audio or video review, or a defined collection of new examples. We confirm coverage and data rights before committing." },
          { icon: CheckSquare, title: "Agent and workflow testing", body: "Check actions, approvals, handoffs and failure cases in an authorized test environment." },
        ]} />
      </Section>
      <Section id="quality" tone="tint" eyebrow="Quality & sample work" title="Agree on what passes before reviewing the batch">
        <Steps steps={[
          { title: "Calibrate on a small sample", body: "Agree on the rubric, edge cases and acceptance criteria. Compare decisions on sample items before production." },
          { title: "Check the reviewers’ decisions", body: "Choose which items to double-review. Resolve disagreements and record which rules caused uncertainty." },
          { title: "Hand back evidence", body: "Receive an item-level scorecard, reasons for failures, and a summary with the number of items checked." },
        ]} />
        <Link href="/ratings#scorecards" className="link mt-5 inline-block">View a fictional example scorecard</Link>
      </Section>
      <Section id="data" eyebrow="Data handling" title="Start with a brief, not your raw data">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="card"><h3 className="font-semibold">Scope access</h3><p className="mt-2 text-muted">Agree on tools, named access, reviewer locations and what each reviewer can see. Don’t send account credentials.</p></div>
          <div className="card"><h3 className="font-semibold">Agree on permission</h3><p className="mt-2 text-muted">Confirm the right to use the data. Discuss confidentiality, data processing terms and transfer restrictions before sharing real records.</p></div>
          <div className="card"><h3 className="font-semibold">Plan the handover</h3><p className="mt-2 text-muted">Confirm the delivery format, retention, deletion and who to contact if there’s a problem.</p></div>
        </div>
        <Link href="/trust-safety" className="link mt-5 inline-block">Read Trust &amp; Safety</Link>
      </Section>
      <Section id="pilots" tone="tint" eyebrow="Pilots & pricing" title="Test a small batch before you scale"
        intro="We quote in USD once we understand the task and review requirements. There’s no obligation to continue after a pilot.">
        <Steps steps={[
          { title: "Paid pilot", body: "One agreed sample, a shared definition of quality, and a scorecard you can use to decide what’s next." },
          { title: "Defined project", body: "Set the batch size, turnaround, review coverage and acceptance criteria in writing before work starts." },
          { title: "Ongoing review", body: "For repeat workloads, agree on capacity, reporting and how we’ll handle guideline changes." },
        ]} />
      </Section>
      <Section id="questions" eyebrow="FAQ" title="Before you start">
        <div className="grid gap-3">
          {questions.map(({ q, a }) => (
            <details className="card" key={q}>
              <summary className="cursor-pointer font-semibold text-ink">{q}</summary>
              <p className="mt-3 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Section>
      <Section id="team-contact" tone="tint" eyebrow="Direct contact" title="Tell us what you want evaluated"
        intro="Start with the goal, type of data, rough volume and deadline. If you have an example, keep it fictional or redacted until we’ve agreed how to handle project data.">
        <div className="flex flex-wrap gap-3">
          <a className="btn-accent" href={site.telegram.hub}>Scope a pilot on Telegram</a>
          <a className="mm-header-contact" href={`mailto:${site.email.hello}?subject=AI%20teams%20pilot`}>Email the team</a>
        </div>
      </Section>
    </>
  );
}
