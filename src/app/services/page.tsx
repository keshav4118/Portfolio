import Link from "next/link";
import { Portfolio } from "@/components/Portfolio";
import { ServiceList } from "@/components/Services";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";
import { profile } from "@/data/site";

export const metadata = pageMetadata(
  "/services", "Freelance web & software development services",
  "Need a new website, an online store or a fix for a manual task? Compare services, see working examples and find out what to share for an estimate.",
);

export default function ServicesPage() {
  return (
    <Portfolio>
      <section className={styles.chapter}>
        <p className={styles.label}>Freelance development · {profile.location}</p>
        <h1>What can I help you build?</h1>
        <p className={styles.lead}>
          You don’t need a technical brief. Start with what you want your customers
          or your team to be able to do.
        </p>
        <ServiceList />
        <div className={styles.actions}>
          <a className={styles.button} href="#contact">Describe your project</a>
          <Link className={styles.link} href="/faq">Costs, timing and handover</Link>
          <Link className={styles.link} href="/examples">Try a business example</Link>
          <Link className={styles.link} href="/agencies">Agency collaboration</Link>
        </div>
      </section>
    </Portfolio>
  );
}
