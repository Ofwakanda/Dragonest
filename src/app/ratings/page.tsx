import { PageHero, Section } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How We Check AI Work",
  description: "An illustrative AI evaluation example from Middlemen.",
  path: "/ratings",
});

export default function RatingsPage() {
  return (
    <>
      <PageHero eyebrow="Quality example" title="What a review finding looks like"
        subhead="A fictional example showing how a reviewer checks an AI answer against a rule and records the reason for their decision." />
      <Section id="scorecards" title="Example: a refund outside the return window">
        <dl className="grid gap-4 md:grid-cols-3">
          <div className="card"><dt className="font-semibold">Rule</dt><dd className="mt-2 text-muted">Standard items can be returned within 30 days.</dd></div>
          <div className="card"><dt className="font-semibold">Model answer</dt><dd className="mt-2 text-muted">The assistant approves a standard return on day 35.</dd></div>
          <div className="card"><dt className="font-semibold">Reviewer finding</dt><dd className="mt-2 text-muted">Fail: the answer approves a return five days after the allowed window.</dd></div>
        </dl>
      </Section>
    </>
  );
}
