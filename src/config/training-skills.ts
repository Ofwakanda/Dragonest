type PlatformExample = { name: string; href: string };

export type TrainingSkill = {
  name: string;
  practice: string;
  image: string;
  platforms: readonly PlatformExample[];
  pay: string;
  paySource: PlatformExample;
};

const outlier = { name: "Outlier opportunities", href: "https://app.outlier.ai/opportunities" };
const generalist = { name: "DataAnnotation Generalist", href: "https://www.dataannotation.tech/job-board/generalist" };
const mindrift = { name: "Mindrift writing and editing", href: "https://mindrift.ai/project/writing" };
const aether = { name: "Outlier Aether", href: "https://outlier.ai/aether-faq" };
const outlierAudio = { name: "Outlier audio and text evaluator", href: "https://app.outlier.ai/opportunities" };
const alignerr = { name: "Alignerr data labeling", href: "https://www.alignerr.com/en/jobs/00cc3abb-d6e4-4cce-b01b-0fe62154c3b5" };
const welo = { name: "Welo Data video and audio rater", href: "https://jobs.lever.co/weloglobal/d78f3ff9-8d1d-452b-9981-2a6302c46b3b?lever-source=applyremote.co" };
const mercor = { name: "Mercor enterprise SaaS operations", href: "https://work.mercor.com/jobs/list_AAABofcbjupzaGdCqQVJCZcf/alignment-enterprise-saas-operations-must-own-macbook" };

export const trainingSkills: readonly TrainingSkill[] = [
  {
    name: "Response Review & Evidence",
    practice: "Score or compare model answers against a rubric, then cite the rule or fact that decides your verdict.",
    image: "middlemen-task-review.webp",
    platforms: [generalist, outlier],
    pay: "Up to $18 USD/hour in an Outlier generalist listing.",
    paySource: outlier,
  },
  {
    name: "Answer Repair",
    practice: "Rewrite the part an AI got wrong while preserving the facts and useful details it got right.",
    image: "middlemen-hero-owners.webp",
    platforms: [generalist, mindrift],
    pay: "Up to $30 USD/hour advertised for Mindrift writing and editing projects. Check for openings.",
    paySource: mindrift,
  },
  {
    name: "Multi-Turn Conversation QA",
    practice: "Check whether an assistant carries earlier constraints forward and responds to the latest instruction.",
    image: "middlemen-remote-work.webp",
    platforms: [aether],
    pay: "Up to $15 USD/hour for core work in a related Outlier audio and text evaluator listing.",
    paySource: outlierAudio,
  },
  {
    name: "Image Comparison & Edit QA",
    practice: "Compare two images with the edit brief and flag unintended changes or missed instructions.",
    image: "middlemen-hero-catalogue.webp",
    platforms: [outlier],
    pay: "Up to $18 USD/hour in an Outlier image and video judging listing.",
    paySource: outlier,
  },
  {
    name: "Entity Tagging & Grounding",
    practice: "Tag an exact span of text or box an object, then point to the evidence for that label.",
    image: "middlemen-hero-trust.webp",
    platforms: [alignerr, { name: "MO AI contributor roles", href: "https://moannotation.com/contributors" }],
    pay: "$40–$120 USD/hour advertised in one Alignerr data labeling listing. This is not a starting rate.",
    paySource: alignerr,
  },
  {
    name: "Video & Audio QA",
    practice: "Judge visuals, motion and sound separately, and use timestamps to back up your findings.",
    image: "middlemen-hero-accessibility.webp",
    platforms: [outlier, welo],
    pay: "$20.25 USD/hour in a Welo Data video and audio rater listing for US English.",
    paySource: welo,
  },
  {
    name: "Professional Workflow Demonstration",
    practice: "Complete a realistic assignment, explain a consequential choice and verify the final handoff.",
    image: "middlemen-hero-about.webp",
    platforms: [mercor],
    pay: "$40–$140 USD/hour advertised for this Mercor specialist role, which requires a qualifying Mac and relevant experience or study.",
    paySource: mercor,
  },
];
