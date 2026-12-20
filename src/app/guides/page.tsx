import Link from "next/link";
import { Portfolio } from "@/components/Portfolio";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";
import { guides } from "@/data/guides";

export const metadata = pageMetadata("/guides", "Small business guides to websites and software",
  "Six practical decisions about stock, payments, customer enquiries, Excel, booking and AI. Try a simple check before you buy or build software.");

export default function Guides() {
  return <Portfolio>
    <section className={styles.chapter}>
      <p className={styles.label}>Business guides</p>
      <h1>Before you buy software</h1>
      <p className={styles.lead}>A few checks you can run with your team, even if you never hire a developer.</p>
      <ul className={styles.directory}>
        {guides.map(guide => <li key={guide.slug}>
          <Link href={"/guides/" + guide.slug}>
            <span>{guide.title}</span><p>{guide.answer}</p><span aria-hidden="true">→</span>
          </Link>
        </li>)}
      </ul>
    </section>
  </Portfolio>;
}
