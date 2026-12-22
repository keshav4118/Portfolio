import Link from "next/link";
import { Portfolio } from "@/components/Portfolio";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";
import css from "./gallery.module.css";

const path = "/examples/websites";
export const metadata = pageMetadata(path, "Website examples by industry",
  "Browse Keshav Sharma’s project work by industry and try seven interactive demos with sample data.");

const key = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");
const work = [
  ["Online retail", "HIM&I", "Independent project", "Mobile checkout, orders and stock for a fragrance brand.", "/work/himandi"],
  ["Finance", "BancApp Automation", "Previous employment", "I built the company website while working at BancApp.", "/#previous-employment"],
  ["Finance", "ReconSyde", "Previous employment", "I helped the team build software to match payments with bank records.", "/engineering#flagship"],
  ["Software", "Software & automation", "Independent projects", "Explore my work on testing, development workflows and HR software.", "/#software"],
  ["Creative services", "Portfolio websites", "Independent projects", "Rajat Rathore’s marketing portfolio and my own website.", "/#portfolios"],
];
const demos = [
  ["Hair & beauty", "Salon appointment", "salon"],
  ["Fitness & sport", "Gym membership", "gym"],
  ["Food & drink", "Restaurant order", "restaurant"],
  ["Home services", "Service enquiry", "enquiries"],
  ["Online retail", "Stock check", "store"],
  ["Cars", "Detailing estimate", "automotive"],
  ["Real estate", "Neighbourhood comparison", "property"],
];

export default async function Gallery({ searchParams }: {
  searchParams: Promise<{ industry?: string | string[] }>;
}) {
  const { industry } = await searchParams;
  const industries = [...new Set([...work, ...demos].map(([name]) => name))].sort();
  const selected = industries.find(name => key(name) === industry);
  const matches = (name: string) => !selected || name === selected;
  const projects = work.filter(([name]) => matches(name));
  const interactive = demos.filter(([name]) => matches(name));

  return <Portfolio>
    <div className={css.gallery}>
      <p className={styles.label}>Projects &amp; examples</p>
      <h1>{selected || "Browse by industry"}</h1>
      {!selected ? <p>Start with <Link href="/#work">my projects</Link> or <a href="#interactive">try a demo</a>.</p>
        : selected === "Finance" ?
          <p>These are my contributions at BancApp, not freelance commissions.</p> : null}
      <form action={path} className={css.filter}>
        <label htmlFor="industry">Industry</label>
        <select id="industry" name="industry" key={selected || "all"} defaultValue={selected ? key(selected) : ""}>
          <option value="">All industries</option>
          {industries.map(name => <option key={name} value={key(name)}>{name}</option>)}
        </select>
        <button type="submit" className={styles.button}>Show results</button>
        {selected ? <Link href={path}>View all</Link> :
          <Link href={path + "?industry=finance"}>Finance work →</Link>}
      </form>

      {!!projects.length && <section>
        <h2>My work</h2>
        <div className={css.work}>
          {projects.map(([, title, role, summary, href]) =>
            <Link href={href} key={title} prefetch={false}>
              <span className={styles.label}>{role}</span>
              <strong>{title} ↗</strong>
              <span>{summary}</span>
            </Link>)}
        </div>
      </section>}

      {!!interactive.length && <section id="interactive">
        <h2>Interactive demos</h2>
        <p>Try these with sample details. Nothing is sent, booked or charged.</p>
        <div className={css.demos}>
          {interactive.map(([, title, target]) =>
            <Link key={target} className={styles.link} href={"/examples#" + target}>{title} →</Link>)}
        </div>
      </section>}

      <div className={styles.actions}>
        <Link href="/#contact" className={styles.button}>Discuss your project →</Link>
        <Link href="/examples" className={styles.link}>All interactive demos</Link>
        {selected && <Link href={path} className={styles.link}>All industries</Link>}
      </div>
    </div>
  </Portfolio>;
}
