import Link from "next/link";
import { FinalCta, Section } from "@/components/ui";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "For AI Reviewers",
  description: "Ask Middlemen about AI review skills, private practice and accessibility.",
  path: "/taskers",
});

export default function TaskersPage() {
  return (
    <>
      <TaskingBackdrop image="remote" eyebrow="For reviewers" title="AI tasking for disabled and neurodivergent reviewers"
        description="AI reviewers check answers, labels, and workflows against instructions and explain their decisions. Ask Middlemen about practicing with fictional tasks." />
      <Section id="apply" title="Your work, your identity">
        <p className="max-w-3xl text-muted">Practice doesn’t require a third-party tasking account. If you apply to an outside platform, apply under your own identity and complete its assessments yourself. We don’t provide accounts, promise placements, or guarantee pay.</p>
        <Link href="/accessibility" className="link mt-4 inline-block">Ask about accessibility or accommodations</Link>
      </Section>
      <FinalCta title="Ask about practice" body="Reach us directly. Please don’t send passwords, verification codes, or identity documents." primary={{ href: site.telegram.hub, label: "Chat on Telegram" }} secondary={{ href: `mailto:${site.email.hello}`, label: "Email Middlemen" }} />
    </>
  );
}
