import { Section } from "@/components/ui";

export function SimulatorComingSoon() {
  return (
    <Section id="simulator" tone="tint" eyebrow="Practice AI tasking" title="Simulator coming soon">
      <p className="max-w-3xl text-muted">
        Practice reviewing AI answers, checking data labels, and testing workflows with fictional examples.
        No third-party tasking account needed.
      </p>
    </Section>
  );
}
