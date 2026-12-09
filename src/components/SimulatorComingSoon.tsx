import Link from "next/link";
import { Section } from "@/components/ui";

export function SimulatorComingSoon() {
  return (
    <Section id="simulator" tone="tint" eyebrow="Practice AI tasking" title="Simulator coming soon">
      <p className="max-w-3xl text-muted">
        Practice reviewing AI answers, checking data labels, and testing workflows with fictional examples.
        No third-party tasking account needed.
      </p>
      <Link className="link mt-4 inline-block" href="/training">See the planned course and simulator skills</Link>
    </Section>
  );
}
