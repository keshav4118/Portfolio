import Link from "next/link";
import { Portfolio, StoreLink, StorePhoto } from "@/components/Portfolio";
import styles from "@/components/portfolio.module.css";
import { himandi, himandiTests } from "@/data/site";

const social = {
  title: "HIM&I: building an online perfume store",
  description: himandi.description,
};

export const metadata = {
  title: "E-commerce Development Case Study: HIM&I",
  description: himandi.description,
  alternates: { canonical: himandi.links.writeup },
  openGraph: { ...social, url: himandi.links.writeup },
  twitter: { ...social, card: "summary_large_image" },
};

export default function HimandiCaseStudy() {
  return (
    <Portfolio>
      <article className={styles.story}>
        <Link className={styles.link} href="/#work">← Selected work</Link>
        <h1>Building the HIM&amp;I online store</h1>
        <p className={styles.lead}>
          I designed, built and launched the online store for HIM&I,
          an Indian brand that sells 12 fragrances.
        </p>
        <StoreLink />
        <StorePhoto wide />

        <div className={styles.prose}>
          <h2>How many bottles can we sell?</h2>
          <p>
            The team kept sales, stock and customer balances in separate records.
            Subtracting sales from purchases gave them an estimate, but that
            number could include a damaged bottle or one set aside for personal use.
          </p>
          <p>
            I gave each fragrance two counts: what the records suggest is left
            and what the team has confirmed is available to sell. Only the second
            number counts at checkout. Staff can look back at each delivery, sale
            or correction to see why the numbers differ.
          </p>

          <h2>From a phone to the packing desk</h2>
          <p>
            Customers can browse the collection on a phone, pay online and come
            back to track an order or download a receipt. I kept the original
            price on each order so a later price change won’t alter an old receipt.
          </p>
          <p>
            If two customers try to buy the last bottle, the store holds it
            for the first person to reach checkout. It only marks the order paid
            and deducts stock once Cashfree confirms the payment.
          </p>
          <p>
            The team now has one place to check orders, customer histories,
            outstanding balances and low stock. They can also update product
            details themselves.
          </p>

          <h2>Checking a real order</h2>
          <p>
            I followed a live ₹499 payment through the store. I checked the paid
            order, the change in stock, the receipt and both confirmation emails.
            A live refund was still untested at that release.
          </p>

          <h2>What to try in your own shop</h2>
          <p>Pick a product with one unit left. If someone sets it aside for a replacement, can the next customer still buy it online? That’s a small test of whether your store and your team agree on what’s for sale.</p>
          <Link className={styles.link} href="/guides/inventory">How to check stock with a simple sheet →</Link>
          <details>
            <summary>Technical notes and release tests</summary>
            <p>
              I built the storefront with Next.js, React and TypeScript, and
              the API with Django REST Framework. I used PostgreSQL transactions
              and row locks for stock reservations, and signed Cashfree webhooks
              for payment updates.
            </p>
            <p>
              I deployed the storefront on Vercel and the Docker services on
              Oracle Cloud, with Neon PostgreSQL, Redis and Celery. The release
              checks included {himandiTests.backend} backend tests and {himandiTests.browser} browser tests. All passed.
            </p>
          </details>
          <div className={styles.actions}>
            <Link href="/services/ecommerce" className={styles.button}>Plan an online store</Link>
            <Link href="/services/python-development" className={styles.link}>Python &amp; payment APIs</Link>
          </div>
          <Link href="/#work" className={styles.link}>← Back to my work</Link>
        </div>
      </article>
    </Portfolio>
  );
}
