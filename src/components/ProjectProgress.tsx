import type { CSSProperties } from "react";
import Link from "next/link";
import { Section } from "@/components/ui";

const steps = [
  { image: "01-brief", title: "Start with the rule", note: "Standard items can be returned within 30 days." },
  { image: "02-review", title: "Check the AI’s answer", note: "The AI approves a standard return on day 35." },
  { image: "03-findings", title: "Show what went wrong", note: "The answer breaks the rule by five days. The reviewer marks it as a fail and explains why." },
  { image: "04-revision", title: "Propose a correction", note: "Explain that the standard return window has closed rather than approving the return." },
  { image: "05-retest", title: "Check the boundary", note: "In the retest example, day 30 should pass and day 31 should fail." },
] as const;

export function ProjectProgress() {
  return (
    <Section id="project-progress" eyebrow="Project progress & evidence" title="See what AI review work looks like"
      intro="Follow one fictional task from the instructions to the final check. This is a Middlemen demo, not client work, a platform endorsement, or an earnings claim.">
      <ol className="mm-progress-grid">
        {steps.map(({ image, title, note }, index) => (
          <li key={image} className="mm-progress-scene" style={{ "--mm-progress-image": `url("/images/progress/${image}.svg")` } as CSSProperties}>
            <div className="mm-progress-copy">
              <p className="mm-progress-number">STEP {String(index + 1).padStart(2, "0")}</p>
              <h3>{title}</h3>
              <p>{note}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link className="link mt-5 inline-block" href="/ratings#scorecards">View the sample scorecard</Link>
    </Section>
  );
}
