import { site } from "@/config/site";
import { Section, FinalCta } from "@/components/ui";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Types of AI Work We Review", description: "Discuss response evaluation, data annotation, or workflow QA with Middlemen.", path: "/catalogue" });

export default function CataloguePage() {
  return (
    <>
      <TaskingBackdrop image="catalogue" eyebrow="Work catalogue" title="What do you need handled?" description="Human reviewers can assess model outputs, data labels, and workflow behavior against agreed rules." />
      <Section id="catalogue" title="Common requests">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="card"><h3 className="font-semibold">AI response evaluation</h3><p className="mt-2 text-muted">Review outputs against an agreed rubric and record evidence for each decision.</p></article>
          <article className="card"><h3 className="font-semibold">Data annotation</h3><p className="mt-2 text-muted">Label examples or review existing labels against project instructions.</p></article>
          <article className="card"><h3 className="font-semibold">Workflow QA</h3><p className="mt-2 text-muted">Check whether workflows follow their rules and record where they fail.</p></article>
        </div>
      </Section>
      <FinalCta title="Contact Middlemen" body="Reach us directly by Telegram or email." primary={{ href: site.telegram.hub, label: "Chat on Telegram" }} secondary={{ href: `mailto:${site.email.hello}`, label: "Email Middlemen" }} />
    </>
  );
}
