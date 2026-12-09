import type { CSSProperties } from "react";
import Link from "next/link";
import { TaskingBackdrop } from "@/components/TaskingBackdrop";
import { Section } from "@/components/ui";
import { trainingSkills } from "@/config/training-skills";
import { pageMeta } from "@/lib/seo";
import styles from "./training.module.css";

export const metadata = pageMeta({
  title: "AI Task Training & Practice Simulator | Coming Soon",
  description: "Preview the seven skills planned for Middlemen’s AI task simulator and main training course. See related roles and example advertised rates.",
  path: "/training",
});

export default function TrainingPage() {
  return (
    <>
      <TaskingBackdrop
        image="review"
        eyebrow="Middlemen training · Coming Soon"
        title="Practice the work AI reviewers do."
        description="Our simulator and main course are in development. Preview the seven skills we’re building and see examples of roles that use them."
      >
        <Link href="#skills" className="mm-hero-primary">Explore the seven skills</Link>
      </TaskingBackdrop>

      <Section id="training-options" eyebrow="In development" title="Two ways to learn">
        <div className={styles.options}>
          <article className={styles.option} style={{ "--training-image": 'url("/images/middlemen-hero-about.webp")' } as CSSProperties}>
            <div className={styles.optionCopy}>
              <span className={styles.badge}>Coming Soon</span>
              <h3>AI Task Training Course</h3>
              <p>Learn the skills in order through worked examples, exercises and a final practice project. Our draft plan allows about seven hours per skill, with shorter or two-week schedules.</p>
            </div>
          </article>
          <article className={styles.option} style={{ "--training-image": 'url("/images/middlemen-hero-accessibility.webp")' } as CSSProperties}>
            <div className={styles.optionCopy}>
              <span className={styles.badge}>Coming Soon</span>
              <h3>Training Simulator</h3>
              <p>Practice on original scenarios, get feedback, and try again. You won’t need an account on an external tasking platform to practice.</p>
            </div>
          </article>
        </div>
        <p className="mt-4 text-muted">Enrollment and public simulator access are not open yet.</p>
      </Section>

      <Section
        id="skills"
        eyebrow="Simulator skills"
        title="Seven skills you’ll practice"
        intro="Platform links show related work, not acceptance of a Middlemen course or a partnership. The figures are USD examples from published listings checked December 9, 2026, not Middlemen pay or typical earnings. Roles, rates and eligibility vary by project, location, experience and availability. No work or income is guaranteed."
      >
        <div className={styles.grid}>
          {trainingSkills.map((skill, index) => (
            <article className={styles.skill} key={skill.name}>
              <div
                className={styles.skillImage}
                style={{ "--training-image": `url("/images/${skill.image}")` } as CSSProperties}
              >
                <span className={styles.badge}>Coming Soon</span>
                <h3>{skill.name}</h3>
              </div>
              <div className={styles.skillCopy}>
                <p className={styles.kicker}>Skill {String(index + 1).padStart(2, "0")} · About 7 hours planned</p>
                <p>{skill.practice}</p>
                <p className={styles.kicker}>Related platforms and roles</p>
                <ul className={styles.links}>
                  {skill.platforms.map((platform) => (
                    <li key={platform.href}><a className="link" href={platform.href}>{platform.name}</a></li>
                  ))}
                </ul>
                <p className={styles.kicker}>Published pay example</p>
                <p>{skill.pay} <a className="link" href={skill.paySource.href}>Source: {skill.paySource.name}</a></p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-muted">Apply to third-party roles independently, using your own account. Always check the current listing and complete any verification or assessment yourself.</p>
      </Section>
    </>
  );
}
