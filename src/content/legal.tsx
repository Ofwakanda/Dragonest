import Link from "next/link";
import { money, pricing, site } from "@/config/site";

/**
 * LEGAL TEMPLATES. Written in plain language as a starting point.
 * They are NOT legal advice. Have a qualified lawyer in your jurisdiction
 * review and adapt every document before launch.
 */

type Doc = { summary: string; body: React.ReactNode };
const S = site.name;

export const legal: Record<string, Doc> = {
  terms: {
    summary: "The rules for using our website and services.",
    body: (
      <>
        <h2>1. Who we are</h2>
        <p>{site.legalEntity} (&quot;{S}&quot;, &quot;we&quot;) provides human evaluation and data quality services. These Terms apply to everyone who uses our website or services.</p>
        <h2>2. Project and platform standards</h2>
        <p>We agree the scope and permissions for each project before work begins. We do not take over personal accounts or handle individual platform qualifications.</p>
        <h2>3. Third-party platforms</h2>
        <p>You control your own third-party accounts. We are not a party to your agreement with any platform.</p>
        <h2>4. No income guarantee</h2>
        <p>We do not guarantee any level of work, earnings or income for account owners or taskers. Task availability is controlled by the platforms.</p>
        <h2>5. Fees</h2>
        <p>Our fees are listed on the <Link href="/pricing" className="link">pricing page</Link> and in your plan. We will give at least 30 days&apos; notice before changing fees on an active plan.</p>
        <h2>6. Acceptable use</h2>
        <ul><li>Do not send account passwords, verification codes, or session access by any channel.</li><li>Do not misrepresent your identity, location or qualifications.</li><li>Do not harass or discriminate against anyone.</li></ul>
        <h2>7. Ending the service</h2>
        <p>You may end the service at any time. We may suspend or end the service for breach of these Terms, platform-rule changes, security risks or suspected fraud.</p>
        <h2>8. Liability</h2>
        <p>To the extent permitted by law, our total liability is limited to the fees you paid us in the 3 months before the claim. We are not liable for platform decisions, including suspensions, pay changes or project removals.</p>
        <h2>9. Governing law</h2>
        <p>These Terms are governed by the laws of {site.jurisdiction}.</p>
        <h2>10. Contact</h2>
        <p><a className="link" href={`mailto:${site.email.legal}`}>{site.email.legal}</a></p>
      </>
    ),
  },
  privacy: {
    summary: "What personal data we collect, why, and your rights.",
    body: (
      <>
        <h2>1. Data we collect</h2>
        <ul>
          <li><strong>Enquiries:</strong> If you contact us, we receive the contact information and message you choose to send. Please do not send platform credentials or verification codes.</li>
          <li><strong>Taskers:</strong> name, email, country, time zone, skills, identity-verification result, payout details, work records, session recordings, and any accommodation needs you choose to share.</li>
          <li><strong>Visitors:</strong> necessary cookies and, with consent only, anonymous analytics.</li>
        </ul>
        <h2>2. Why we use it</h2>
        <p>To provide the service, verify identity, prevent fraud, pay people, check quality, resolve disputes and meet legal obligations. We do not sell personal data or use it for advertising.</p>
        <h2>3. Sensitive information</h2>
        <p>Requests for accommodations are optional. Describe what would help without including a diagnosis or medical records.</p>
        <h2>4. Retention</h2>
        <p>Session recordings: 90 days, or until a dispute closes. Audit logs: 2 years. Identity-verification results: as long as the law requires. Other data: while you use the service plus 12 months, unless the law requires longer.</p>
        <h2>5. Sharing</h2>
        <p>With our identity-verification partner, payment providers, hosting providers under data-processing agreements, and authorities where legally required.</p>
        <h2>6. Your rights</h2>
        <p>You can ask to access, correct, delete, export or restrict your data, and object to processing, subject to legal limits. Email <a className="link" href={`mailto:${site.email.privacy}`}>{site.email.privacy}</a>. You may also complain to your local data-protection authority.</p>
        <h2 id="cookies">7. Cookies</h2>
        <p>Necessary cookies keep the site secure and remember your cookie choice. Analytics cookies are off unless you turn them on. You can change your choice any time with &quot;Cookie settings&quot; in the footer.</p>
      </>
    ),
  },
  "tasker-agreement": {
    summary: "The agreement between taskers and us.",
    body: (
      <>
        <h2>1. Your status</h2>
        <p>You are an independent contractor, not an employee, unless the law where you live says otherwise. You choose your hours and can decline any assignment.</p>
        <h2>2. Pay</h2>
        <ul>
          <li>At least {pricing.taskerShare}% of the gross task earnings for work you complete.</li>
          <li>Paid every Friday for the previous week&apos;s approved work, even if an owner pays us late.</li>
          <li>You never pay to join, train, test or receive work.</li>
          <li>We do not guarantee any number of hours or amount of income.</li>
        </ul>
        <h2>3. Rules</h2>
        <ul>
          <li>Work only inside our secure, recorded session.</li>
          <li>Do not try to access, copy or reveal account credentials or task content.</li>
          <li>Follow each platform&apos;s guidelines and our session rules.</li>
          <li>Don&apos;t let anyone else work under your identity.</li>
        </ul>
        <h2>4. Accommodations</h2>
        <p>You may ask for accommodations at any time. They are free, confidential and never reduce your pay share or ratings. See our <Link className="link" href="/legal/anti-discrimination">Anti-Discrimination Policy</Link>.</p>
        <h2>5. Recordings</h2>
        <p>Sessions are recorded for quality, security and disputes, kept for 90 days, and viewable by you on request.</p>
        <h2>6. Ending</h2>
        <p>You may stop at any time. We pay for all approved work through your last day.</p>
      </>
    ),
  },
  "data-processing": {
    summary: "How we process personal data on behalf of account owners and platforms.",
    body: (
      <>
        <h2>1. Roles</h2>
        <p>When we process task content or platform data for an account owner or platform, they are the controller and we are the processor. For tasker data, we are the controller.</p>
        <h2>2. Instructions</h2>
        <p>We process controller data only on documented instructions and only to deliver the services.</p>
        <h2>3. Security measures</h2>
        <ul><li>Encryption at rest and in transit</li><li>Isolated virtual machines per account</li><li>No clipboard, file transfer or USB</li><li>Role-based access and 2FA</li><li>Tamper-evident audit logs kept for 2 years</li></ul>
        <h2>4. Sub-processors</h2>
        <p>We keep a current list of sub-processors (hosting, identity verification, payments) and give 30 days&apos; notice of changes, with a right to object.</p>
        <h2>5. Breaches</h2>
        <p>We notify the controller without undue delay, and within 72 hours of becoming aware of a personal data breach.</p>
        <h2>6. Deletion and return</h2>
        <p>At the end of the service we delete or return controller data within 30 days, unless the law requires us to keep it.</p>
        <h2>7. Audits</h2>
        <p>We make information available to show compliance and allow reasonable audits once a year, with 30 days&apos; notice.</p>
      </>
    ),
  },
  "anti-discrimination": {
    summary: "Our commitment to fair treatment and reasonable accommodations.",
    body: (
      <>
        <h2>1. Our commitment</h2>
        <p>We do not discriminate on the basis of disability, health condition, neurodivergence, race, ethnicity, national origin, religion, sex, gender identity, sexual orientation, age (over 18), marital or family status, or where someone lives.</p>
        <h2>2. Accommodations</h2>
        <p>We provide reasonable accommodations to taskers and applicants at no cost. You don&apos;t need to share a diagnosis. Accommodation requests never affect assignment decisions, pay share or ratings.</p>
        <h2>3. Ratings and reviews</h2>
        <p>Reviews may not mention a person&apos;s disability, accommodations or identity. Account owners may not reject a tasker for these reasons.</p>
        <h2>4. Language</h2>
        <p>We use respectful, plain language. Slurs and demeaning language are not allowed anywhere on our platform.</p>
        <h2>5. Reporting</h2>
        <p>Report discrimination to <a className="link" href={`mailto:${site.email.legal}`}>{site.email.legal}</a>. We investigate within 10 business days and do not tolerate retaliation.</p>
      </>
    ),
  },
  "platform-compliance": {
    summary: "Important limits on which platforms we work with.",
    body: (
      <>
        <h2>Quality and security standards</h2>
        <p>{S} agrees on review rules and permitted project access before work starts. We do not take over personal accounts.</p>
        <p>All work is performed in isolated virtual environments with tamper evident logging. We maintain client satisfaction scores above 4.8 out of 5.0 to protect every account in our network.</p>
        <h2>How we review</h2>
        <ul>
          <li>Every account onboarding includes a review of current queue availability and project rubrics.</li>
          <li>We monitor task completion metrics, accuracy benchmarks, and client feedback continuously.</li>
          <li>We sample work weekly to prevent quality score drops or platform strikes.</li>
        </ul>
        <h2>Owner responsibility</h2>
        <p>Account owners keep 100% legal ownership and remain responsible for platform taxes, reporting and legal compliance. Our review is not legal advice.</p>
        <h2>Free onboarding</h2>
        <p>Account onboarding, queue reviews, and specialist assignments are 100% free with zero upfront charges.</p>
      </>
    ),
  },
};
