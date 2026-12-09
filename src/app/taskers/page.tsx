import Link from "next/link";
import { FinalCta, Section } from "@/components/ui";
import { SimulatorComingSoon } from "@/components/SimulatorComingSoon";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "For AI Reviewers",
  description: "Learn about AI review work, accessibility and the upcoming Middlemen practice simulator.",
  path: "/taskers",
});

export default function TaskersPage() {
  return (
    <>
      <TaskingBackdrop image="remote" eyebrow="For reviewers" title="AI tasking for disabled and neurodivergent reviewers"
        description="AI reviewers check answers, labels, and workflows against instructions and explain their decisions." />
      <section className="mm-practice-story mm-practice-taskers" aria-labelledby="practice-taskers-heading">
        <div className="container mm-practice-grid">
          <div className="mm-practice-copy">
            <p className="mm-kicker">What you practice</p>
            <h2 id="practice-taskers-heading">Read the rule. Check the AI answer.</h2>
            <p>In this fictional case, a damaged final-sale item needs review by a support agent. The AI was wrong to reject the return outright and claim a refund was issued.</p>
          </div>
          <figure className="mm-practice-frame">
            <img src="/images/middlemen-simulator-case.webp" width={924} height={257} loading="lazy" decoding="async" alt="Practice task: the guideline calls for escalation of damaged final-sale items, but the AI refuses escalation and claims it already refunded the order." />
            <img src="/images/middlemen-simulator-feedback.webp" width={924} height={226} loading="lazy" decoding="async" alt="Simulator feedback explains that the return should be escalated and a refund cannot be confirmed before inspection." />
            <figcaption>Middlemen simulator screenshots. Fictional refund case, no client data.</figcaption>
          </figure>
        </div>
      </section>
      <Section id="apply" title="Your work, your identity">
        <p className="max-w-3xl text-muted">Practice doesn’t require a third-party tasking account. If you apply to an outside platform, apply under your own identity and complete its assessments yourself. We don’t provide accounts, promise placements, or guarantee pay.</p>
        <Link href="/accessibility" className="link mt-4 inline-block">Ask about accessibility or accommodations</Link>
      </Section>
      <SimulatorComingSoon />
      <FinalCta title="Contact Middlemen" body="Reach us directly. Please don’t send passwords, verification codes, or identity documents." primary={{ href: site.telegram.hub, label: "Chat on Telegram" }} secondary={{ href: `mailto:${site.email.hello}`, label: "Email Middlemen" }} />
    </>
  );
}
