import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Portfolio } from "@/components/Portfolio";
import { Questions } from "@/components/Services";
import styles from "@/components/portfolio.module.css";
import { services } from "@/data/services";
import { pageMetadata } from "@/data/metadata";
import { profile, siteUrl } from "@/data/site";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

function serviceFor(slug: string) {
  return services.find((item) => item.slug === slug) ?? notFound();
}

type Props = PageProps<"/services/[slug]">;

export async function generateMetadata({ params }: Props) {
  const s = serviceFor((await params).slug);
  return pageMetadata(`/services/${s.slug}`, s.name, s.description);
}

export default async function ServicePage({ params }: Props) {
  const s = serviceFor((await params).slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: `${siteUrl}/services/${s.slug}`,
    provider: { "@type": "Person", "@id": siteUrl + "/#keshav", name: profile.name, url: siteUrl },
  };
  return (
    <Portfolio>
      <article className={styles.chapter}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <Link className={styles.link} href="/services">← All services</Link>
        <h1>{s.name}</h1>
        <p className={styles.lead}>{s.intro}</p>
        <div className={styles.actions}>
          <a className={styles.button} href="#start">What to send me ↓</a>
          <a className={styles.link} href="#questions">Common questions</a>
        </div>
        <section className={styles.example}>
          <div className={styles.sample}>
            <Image src={s.image} alt={s.alt} fill sizes="(max-width: 760px) 90vw, (max-width: 1260px) 45vw, 560px" />
          </div>
          <div>
            <h2>From my work</h2>
            <p>{s.example}</p>
            <div className={styles.actions}>
              {s.proof.map(({ href, label }) => <Link key={href} href={href} className={styles.link}>{label} →</Link>)}
            </div>
          </div>
        </section>
        <section id="questions" className={styles.about}>
          <h2>Common questions</h2>
          <div>
            <Questions items={s.questions} />
            <Link className={styles.link} href="/faq">Estimates, timing and handover →</Link>
          </div>
        </section>
        <section id="start" className={styles.about}>
          <h2>Where to start</h2>
          <div>
            <p>{s.firstStep}</p>
            <a className={styles.button} href="#contact">Discuss this project</a>
          </div>
        </section>
      </article>
    </Portfolio>
  );
}
