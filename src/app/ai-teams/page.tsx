import Image from "next/image";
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

const dataControls = [
  { title: "Mutual NDA before confidential data", body: "We sign a mutual non-disclosure agreement with you before either side shares confidential material. If the work involves personal data, we check whether a data processing agreement (DPA) and transfer terms are needed and put them in place before access." },
  { title: "Named, limited reviewer access", body: "We agree who can see the data and from which countries. Only approved reviewers get access to what they need, using individual accounts and confidentiality commitments. No shared logins." },
  { title: "An approved workspace", body: "We agree on transfer and storage methods before any data moves. We can scope work inside your own workspace. No unapproved downloads, screenshots, or uploads to external AI tools. We don’t reuse your data to train models without written permission." },
  { title: "Close access and handle incidents", body: "Before work starts, we agree how to remove access, return or delete files, and confirm completion. We also name an incident contact and agree how quickly to notify you of a suspected data incident." },
];

const questions = [
  { q: "Do you sign an NDA before a pilot?", a: "Yes. We can start with a brief or fictional sample. Before sharing confidential material, both sides sign a mutual NDA. If personal data is in scope, we agree any required data processing and transfer terms separately." },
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
          <Link href="#data" className="mm-hero-telegram">Review security &amp; NDA</Link>
        </div>
      </TaskingBackdrop>
      <PathNav audience="teams" />
      <Section id="services" eyebrow="What we do" title="Pick what you need checked">
        <FeatureGrid cols={2} items={[
          { icon: Bot, title: "Model evaluation", body: "Compare model answers, check facts and instructions, and record evidence for each decision." },
          { icon: Tags, title: "Data annotation and QA", body: <>
            <p>Label examples, audit existing labels, and flag edge cases or unclear instructions.</p>
            <figure className="mm-inline-illustration">
              <Image src="/images/future/annotation-example.webp" width={1599} height={900} unoptimized
                alt="Illustration of a reviewer checking boxes drawn around vehicles in an image." />
              <figcaption>Illustration of an image annotation review.</figcaption>
            </figure>
          </> },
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
      <Section id="data" eyebrow="Security, NDA & data handling" title="Agree the safeguards before any data moves"
        intro="Start with a non-confidential brief or a fictional sample. Send no sensitive files over Telegram or email. We only accept work if we can meet the agreed safeguards.">
        <div className="grid gap-4 md:grid-cols-2">
          {dataControls.map(({ title, body }) => (
            <article className="card" key={title}>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-muted">{body}</p>
            </article>
          ))}
        </div>
        <Link href="/trust-safety" className="link mt-5 inline-block">Read Trust &amp; Safety</Link>
      </Section>
      <Section id="pilots" tone="tint" eyebrow="Pilots & pricing" title="Test a small batch before you scale"
        intro="We quote in USD once we understand the task and review requirements. There’s no obligation to continue after a pilot.">
        <div className="mm-service-photo mm-service-pilot mb-5">
          <p className="max-w-md"><strong>Bring one task and a small sample.</strong> We’ll agree what counts as a pass before we review the batch.</p>
        </div>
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
        intro="Start with the goal, type of data, rough volume and deadline. Please don’t attach confidential or personal data. We’ll agree on the NDA and an approved way to share files before requesting them.">
        <div className="flex flex-wrap gap-3">
          <a className="btn-accent" href={site.telegram.hub}>Scope a pilot on Telegram</a>
          <a className="mm-header-contact" href={`mailto:${site.email.hello}?subject=AI%20teams%20pilot`}>Email the team</a>
        </div>
      </Section>
    </>
  );
}
