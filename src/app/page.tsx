import Link from "next/link";
import { Portfolio, StoreLink, StorePhoto } from "@/components/Portfolio";
import styles from "@/components/portfolio.module.css";
import { certifications, education, himandi, profile, siteUrl } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  url: siteUrl,
  sameAs: [profile.linkedin, profile.github],
  address: { "@type": "PostalAddress", addressLocality: "Gurgaon", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "BancApp Automation Pvt Ltd" },
  alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
  hasCredential: certifications.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.title,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: "IBM" },
    identifier: c.credentialId,
  })),
  knowsAbout: ["E-commerce", "Python", "Django", "FastAPI", "Celery", "PostgreSQL", "ETL", "LangGraph", "RAG", "DevSecOps"],
};

const otherWork = [
  {
    name: "ReconSyde",
    href: "/engineering#flagship",
    story: "At BancApp, I helped build a system that checks more than 10 million transactions a day against bank records. We cut manual reconciliation work by 70%.",
  },
  {
    name: "LeadOS",
    href: "/engineering#leados",
    story: "I built a research tool for finding businesses that might need help with their websites. It keeps the source next to each finding so a person can check it.",
  },
];

export default function Home() {
  return (
    <Portfolio>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={styles.intro}>
        <h1>Hi, I’m <em>Keshav.</em></h1>
        <p>
          I’m a software developer in India. I build online stores and the tools
          people use to run their businesses, from taking orders to tracking payments.
        </p>
      </div>
      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title" className={styles.rule}>Selected work</h2>
        <article className={styles.feature}>
          <Link href={himandi.links.writeup} aria-label="Read the HIM&I case study">
            <StorePhoto />
          </Link>
          <div>
            <p className={styles.label}>Online store · India</p>
            <h3>{himandi.name}</h3>
            <p>{himandi.description}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={himandi.links.writeup}>
                Read the case study <span aria-hidden="true">→</span>
              </Link>
              <StoreLink />
            </div>
          </div>
        </article>
        {otherWork.map(({ name, href, story }) => (
          <article key={name} className={styles.row}>
            <h3>{name}</h3>
            <p>{story}</p>
            <Link className={styles.link} prefetch={false} href={href} aria-label={`More about ${name}`}>
              Project details <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </section>
      <section className={styles.about} id="about">
        <h2>About me</h2>
        <div>
          <p>
            I started at BancApp Automation as a junior developer in 2021.
            Today I lead a team of six engineers there. Most of my work involves
            money and records, where even a small mistake can take hours to untangle.
          </p>
          <p>
            When someone asks me to build a new tool, I like to see how they do
            the job today. Sometimes the most useful thing I can build is a single
            screen that replaces three spreadsheets.
          </p>
          <Link className={styles.link} href="/engineering" prefetch={false}>
            Engineering projects and experience <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </Portfolio>
  );
}
