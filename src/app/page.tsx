import Image from "next/image";
import Link from "next/link";
import { ProjectPreview } from "@/components/projects/ProjectScreens";
import Contact from "@/components/Contact";
import Introduction from "@/components/Introduction";
import { ServiceList } from "@/components/Services";
import { Portfolio, StoreLink, StorePhoto } from "@/components/Portfolio";
import styles from "@/components/portfolio.module.css";
import { bancapp, certifications, education, himandi, portfolioSites, profile, projects, reconsydeLinks, siteUrl } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": siteUrl + "/#keshav",
  name: profile.name,
  jobTitle: "Freelance Full-Stack Developer",
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  url: siteUrl,
  sameAs: [profile.linkedin, profile.github],
  address: { "@type": "PostalAddress", addressLocality: profile.city, addressCountry: "IN" },
  alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
  hasCredential: certifications.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.title,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: "IBM" },
    identifier: c.credentialId,
  })),
  knowsAbout: ["Website development", "E-commerce", "Python", "Django", "FastAPI", "API integration", "QA automation", "PostgreSQL", "DevSecOps"],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Build With Keshav",
  alternateName: profile.name,
  url: siteUrl,
  creator: { "@id": siteUrl + "/#keshav" },
};

export default function Home() {
  return (
    <Portfolio detailedContact>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <Introduction />
      <section id="work" aria-labelledby="work-title">
        <div className={styles.index}>
          <h2 id="work-title" className={styles.rule}>Independent projects</h2>
          <a href="#previous-employment" className={styles.link}>Finance work ↓</a>
          <a href="#software" className={styles.link}>Software &amp; automation <span aria-hidden="true">↓</span></a>
        </div>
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
        <div className={styles.pair} id="portfolios">
          {portfolioSites.map(({ preview, name, tagline, description, links }) => (
            <article key={preview}>
              <fieldset className={styles.preview}>
                <legend className="sr-only">{name} portfolio preview</legend>
                <div className={styles.screens}>
                  <Image className={styles.desktop} src={`/${preview}-desktop.jpg`} alt={`${name}’s portfolio on desktop`}
                    width={1440} height={860} sizes="(max-width: 760px) 90vw, (max-width: 1260px) 44vw, 535px" />
                  <Image className={styles.phone} src={`/${preview}-phone.jpg`} alt={`${name}’s portfolio on a phone`}
                    width={390} height={844} sizes="200px" />
                </div>
                <div className={styles.devices}>
                  <label><input type="radio" name={preview} value="desktop" defaultChecked />Desktop</label>
                  <label><input type="radio" name={preview} value="phone" />Phone</label>
                </div>
              </fieldset>
              <p className={styles.label}>{tagline}</p>
              <h3>{name}</h3>
              <p>{description}</p>
              <div className={styles.actions}>
                {links.demo === "/" ? (
                  <Link className={styles.link} href="/engineering" prefetch={false}>
                    Explore the engineering side <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <a className={styles.link} href={links.demo} target="_blank" rel="noopener noreferrer">
                    Visit Rajat’s portfolio <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className={`${styles.pair} ${styles.tools}`} id="software">
          {projects.map(({ name, diagram, homepage, links }) => homepage && diagram && (
            <article key={diagram}>
              <ProjectPreview id={diagram} name={name} />
              <p className={styles.label}>{homepage.label}</p>
              <h3>{name}</h3>
              <p>{homepage.summary}</p>
              <div className={styles.actions}>
                {links?.writeup && (
                  <Link className={styles.button} href={links.writeup} aria-label={`Read about ${name}`}>Project story</Link>
                )}
                <Link className={styles.link} href={`/engineering#${diagram}`} prefetch={false}>
                  {homepage.link} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="services" className={styles.offer}>
        <h2>How I can help</h2>
        <ServiceList />
        <Link className={styles.link} href="/faq">Questions about costs, timelines and handover →</Link>
      </section>
      <section className={styles.about}>
        <h2>Not sure where to start?</h2>
        <div>
          <p>Tell me about one job that takes too long or one question customers keep asking. We can look at how you handle it today before deciding what to build.</p>
          <p>For a small paid first step, we’ll agree on the price and what you’ll be able to try. That could be one mobile page or a check on a payment flow. You decide whether to go further.</p>
          <div className={styles.actions}>
            <a className={styles.button} href="#contact">Talk through one task</a>
            <Link className={styles.link} href="/guides">Read my business guides →</Link>
            <Link className={styles.link} href="/agencies">Need a developer for your agency?</Link>
          </div>
        </div>
      </section>
      <section id="previous-employment" aria-labelledby="employment-title">
        <div className={styles.index}>
          <h2 id="employment-title" className={styles.rule}>Previous employment</h2>
        </div>
        <div className={styles.pair}>
          <article>
            <a href={bancapp.links.demo} target="_blank" rel="noopener noreferrer">
              <Image src="/bancapp.jpg" width={1440} height={860} sizes="(max-width: 760px) 90vw, (max-width: 1260px) 44vw, 535px"
                alt="BancApp Automation homepage with links to services and a quote request" />
            </a>
            <p className={styles.label}>Company website</p>
            <h3>{bancapp.name}</h3>
            <p>{bancapp.description}</p>
            <div className={styles.actions}>
              <a className={styles.link} href={bancapp.links.demo} target="_blank" rel="noopener noreferrer">
                Visit BancApp <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article>
            <Link href="/engineering#flagship" prefetch={false}>
              <Image src="/reconsyde-systems.png" width={2084} height={1126} sizes="(max-width: 760px) 90vw, (max-width: 1260px) 44vw, 535px"
                alt="ReconSyde connects bank statements, payment systems and accounting records" />
            </Link>
            <p className={styles.label}>Financial software</p>
            <h3>ReconSyde</h3>
            <p>
              At BancApp, I helped build ReconSyde with the engineering team.
              It matches payments against bank records and flags differences
              so someone can investigate them.
            </p>
            <div className={styles.actions}>
              <Link className={styles.link} href="/engineering#flagship" prefetch={false}>
                Review my contribution <span aria-hidden="true">→</span>
              </Link>
              <a className={styles.link} href={reconsydeLinks.demo} target="_blank" rel="noopener noreferrer">
                Visit ReconSyde <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </section>
      <section className={styles.previewStrip}>
        <div>
          <p className={styles.label}>Interactive demos</p>
          <h2>What would your customers do first?</h2>
          <p>Explore 54 fictional websites by industry, or try seven short demos of tasks like booking an appointment, placing an order or getting an estimate.</p>
        </div>
        <div>
          <Link href="/examples/websites" prefetch={false} className={styles.button}>Browse by industry →</Link>
          <div><Link href="/examples" className={styles.link}>Try the examples →</Link></div>
        </div>
      </section>
      <section className={styles.about} id="about">
        <h2>About me</h2>
        <div>
          <p>
            I work directly with founders and small teams, from planning the first
            screen to deploying the software and showing people how to use it.
          </p>
          <p>
            I’m based in {profile.city} and take on remote projects internationally.
            If you’re in another time zone, tell me when your team is usually online.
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
      <section className="noise my-10 overflow-hidden rounded-2xl bg-ink-950 ring-1 ring-white/10">
        <Contact />
      </section>
    </Portfolio>
  );
}
