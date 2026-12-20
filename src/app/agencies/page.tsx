import Link from "next/link";
import { Portfolio } from "@/components/Portfolio";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata("/agencies", "Freelance development for agencies",
  "Bring me in for a Python integration, an online store or release testing. Agree on one small deliverable, how we’ll check it and who handles client communication.");

export default function Agencies() {
  return <Portfolio>
    <article className={styles.chapter}>
      <p className={styles.label}>For design, marketing and development agencies</p>
      <h1>Need another developer on a project?</h1>
      <p className={styles.lead}>You can keep the client relationship. I can work behind the scenes under your brand or join your team for a specific part of the build.</p>
      <div className={styles.actions}>
        <a className={styles.button} href="#contact">Discuss a handoff</a>
        <Link className={styles.link} href="/examples">Try a sample project →</Link>
      </div>
      <section className={styles.about}>
        <h2>Where I can help</h2>
        <div>
          <p><strong>Websites and online stores.</strong> Turn a design into a mobile site or connect a checkout to stock and fulfilment. <Link className={styles.link} href="/work/himandi">See the HIM&amp;I store project →</Link></p>
          <p><strong>Python and integrations.</strong> Move orders between systems, import a spreadsheet or investigate duplicate events. <Link className={styles.link} href="/services/python-development#checkout-check">See a payment check →</Link></p>
          <p><strong>Testing and automation.</strong> Turn a repeated manual check into a test. For work that needs judgement, we can try a small AI-assisted step with human review.</p>
          <Link className={styles.link} href="/work/qa-automation">Testing tool →</Link>{" · "}
          <Link className={styles.link} href="/work/ai-development">AI workflow prototype →</Link>
        </div>
      </section>
      <section className={styles.about}>
        <h2>Start with a paid trial</h2>
        <div>
          <p>Say your client’s forms sometimes create duplicate enquiries. We could take one form, replay a sample enquiry twice in a test environment and check whether the team gets one record or two.</p>
          <p>We’d agree on a fee, deadline and test first. You’d get the test, my findings and a proposed fix. You can decide separately whether you want me to implement it.</p>
        </div>
      </section>
      <section className={styles.about}>
        <h2>Working together</h2>
        <div>
          <p>Send the task, your deadline and the hours you need me online. A redacted example is enough. Please keep passwords and client records out of the brief.</p>
          <p>Before starting, we’ll agree on who talks to the client, access, confidentiality, ownership and how you want updates. I’ll flag blockers and hand over the code or findings with instructions for your team. Ongoing support is a separate decision.</p>
        </div>
      </section>
    </article>
  </Portfolio>;
}
