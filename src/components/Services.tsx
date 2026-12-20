import Link from "next/link";
import { services, type Question } from "@/data/services";
import styles from "./portfolio.module.css";

export function ServiceList() {
  return (
    <ul className={styles.directory}>
      {services.map((service) => (
        <li key={service.slug}>
          <Link href={`/services/${service.slug}`}>
            <span>{service.name}</span>
            <p>{service.description}</p>
            <span aria-hidden="true">↗</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Questions({ items }: { items: readonly Question[] }) {
  return (
    <div className={styles.questions}>
      {items.map(([question, answer, more]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
          {more && <Link className={styles.link} href={more.href}>{more.label} →</Link>}
        </details>
      ))}
    </div>
  );
}
