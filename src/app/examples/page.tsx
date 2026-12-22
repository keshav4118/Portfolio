import Link from "next/link";
import Image from "next/image";
import { Portfolio } from "@/components/Portfolio";
import BusinessPreview from "@/components/BusinessPreview";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata("/examples", "Interactive examples for small businesses",
  "Try a sample appointment, estimate, order or enquiry. See what a customer can do and what your team would need to do next.");

const examples = [
  ["salon", "Salon & spa", "Will an appointment fit?", "Pick a treatment and a time. A client can see when they’ll be finished without having to call."],
  ["gym", "Fitness", "Make the first visit clear", "Switch from a trial to a membership to see what’s included. The gym still controls the calendar."],
  ["restaurant", "Restaurant", "A menu you can order from", "Choose a dish and a quantity. A customer sees the subtotal before the kitchen gets a pickup request."],
  ["enquiries", "Service business", "Who should reply?", "Choose a job and a reply method. See which person on the team would get it and what they need to ask."],
  ["store", "Online shop", "Don’t sell the last mug twice", "Try putting two mugs in the basket when only two are on the shelf. One is promised to a walk-in customer."],
] as const;

export default function Examples() {
  return <Portfolio>
    <section className={styles.chapter}>
      <p className={styles.label}>Seven fictional businesses</p>
      <h1>What would you like to try?</h1>
      <p className={styles.lead}>Change a few details to see how each example works. Nothing gets booked, sent or charged.</p>
      <div className={styles.actions}>
        <Link href="/examples/websites#concepts" className={styles.link}>Explore all 54 fictional websites →</Link>
        <Link href="/#work" className={styles.link}>See my projects →</Link>
      </div>
      <nav className={styles.jump} aria-label="Business examples">
        {examples.map(([id, name]) => <a href={"#" + id} key={id}>{name}</a>)}
        <a href="#automotive">Car detailing</a><a href="#property">Real estate</a>
      </nav>
      {examples.map(([id, name, heading, text]) =>
        <section className={styles.previewRow} id={id} key={id}>
          <div>
            <p className={styles.label}>{name}</p>
            <h2>{heading}</h2>
            <p>{text}</p>
            {id === "store" && <Link className={styles.link} href="/work/himandi">See a real shop I built →</Link>}
          </div>
          <BusinessPreview kind={id} />
        </section>
      )}
      <section className={styles.previewRow} id="automotive">
        <div>
          <p className={styles.label}>Car detailing · Fictional shop</p>
          <h2>What will it cost?</h2>
          <p>Try a bigger vehicle or add an interior clean. Apex Finish shows a sample price and pickup time before the customer books.</p>
          <a className={styles.link} href="/demos/apex-finish/estimate" rel="nofollow">Try the estimate calculator →</a>
        </div>
        <Image width={600} height={360} src="/demos/apex-finish/photos/wash.jpg" alt="A car being washed" />
      </section>
      <section className={styles.previewRow} id="property">
        <div>
          <p className={styles.label}>Real estate · Fictional agency</p>
          <h2>Which home fits the commute?</h2>
          <p>Shortlist two neighbourhoods in Dar &amp; Dune’s Dubai guide. Compare the weekly journey using your own travel times.</p>
          <a className={styles.link} href="/demos/dar-and-dune#neighbourhoods" rel="nofollow">Compare neighbourhoods →</a>
        </div>
        <Image width={600} height={360} src="/demos/dar-and-dune/photos/skyline-small.jpg" alt="Dubai skyline" />
      </section>
      <div className={styles.actions}>
        <a href="#contact" className={styles.button}>Discuss your own example</a>
        <Link href="/services" className={styles.link}>See what I build →</Link>
      </div>
    </section>
  </Portfolio>;
}
