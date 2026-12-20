import Link from "next/link";
import { Portfolio } from "@/components/Portfolio";
import { Questions } from "@/components/Services";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";
import type { Question } from "@/data/services";

export const metadata = pageMetadata(
  "/faq", "Starting a freelance project: costs, timing & handover",
  "What to share for an estimate, how to plan a first release and what to agree about hosting, source code and support before work starts.",
);

const questions: Question[] = [
  ["What should I send for an estimate?", "Tell me who will use the site or tool, what they need to do and where they get stuck today. A link or a screenshot with private details removed is useful. Please don’t email passwords or customer records."],
  ["How much will it cost?", "A simple site with an enquiry link is a different job from a shop with payments and stock control. List the features you need on day one and any tools they must connect to. Ask for build costs and ongoing costs such as hosting to be shown separately."],
  ["How soon can we launch?", "That depends on the first release, the content you already have and any outside approvals, such as a payment account. If a date matters, share it early so we can decide what can wait."],
  ["Can I start small and add to it later?", "Yes. For instance, a first version could show your products and let customers enquire. Adding checkout later would also mean planning stock, payments and delivery."],
  ["Who will own the code and hosting accounts?", "Agree this in writing before work begins. The agreement should name who owns the code, who controls the domain and hosting, and which third-party licences or subscriptions you’ll need."],
  ["What happens after launch?", "Decide who will publish updates, check backups and handle problems. If you want ongoing help, include the work, response times and cost in the scope rather than assuming support is included."],
];

export default function FAQPage() {
  return (
    <Portfolio>
      <article className={styles.chapter}>
        <Link href="/services" className={styles.link}>← Services</Link>
        <h1>Before we start</h1>
        <p className={styles.lead}>A few questions worth asking before you hire a developer.</p>
        <Questions items={questions} />
        <a href="#contact" className={styles.button}>Ask about your project</a>
      </article>
    </Portfolio>
  );
}
