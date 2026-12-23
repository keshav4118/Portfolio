import Link from "next/link";
import Image from "next/image";
import { Portfolio } from "@/components/Portfolio";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";
import concepts from "@/data/website-concepts.json";
import css from "./gallery.module.css";
import Demo from "./Demo";

const path = "/examples/websites";
export const metadata = pageMetadata(path, "Website examples by industry",
  "Browse fictional website concepts, try simulated customer journeys or see Keshav Sharma’s project work.");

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
  searchParams: Promise<{ industry?: string | string[]; preview?: string | string[]; demo?: string }>;
}) {
  const { industry, preview, demo } = await searchParams;
  const catalog = concepts.map((item, index) => ({
    ...item, number: String(index + 1).padStart(2, "0"),
  }));
  const industries = [...new Set([...work, ...demos].map(([name])=>name).concat(catalog.map(item=>item.industry)))].sort();
  const selected = industries.find(name => key(name) === industry);
  const counts = (name: string) => {
    const websites = catalog.filter(item => item.industry === name).length;
    const examples = demos.filter(([industry]) => industry === name).length;
    const projects = work.filter(([industry]) => industry === name).length;
    return [
      websites && `${websites} website${websites === 1 ? "" : "s"}`,
      examples && `${examples} demo${examples === 1 ? "" : "s"}`,
      projects && `${projects} project${projects === 1 ? "" : "s"}`,
    ].filter(Boolean).join(" · ");
  };
  const matches = (name: string) => !selected || name === selected;
  const projects = work.filter(([name]) => matches(name));
  const interactive = demos.filter(([name]) => matches(name));
  const results = catalog.filter(item => matches(item.industry));
  const filter = selected ? "industry=" + key(selected) : "";
  const active = results.find(item => item.id === (demo ?? preview));
  if (active) return <Demo key={active.id} id={active.id} name={active.name}
    back={path + (filter ? "?" + filter : "") + "#concept-" + active.id} />;

  return <Portfolio>
    <div className={css.gallery}>
      <p className={styles.label}>Projects &amp; examples</p>
      <h1>{selected || `${catalog.length} Websites + ${demos.length} Interactive Demos`}</h1>
      {!selected ? <p>Start with <Link href="/#work">my projects</Link>, <a href="#concepts">browse the websites</a> or <a href="#interactive">try a demo</a>.</p>
        : selected === "Finance" && !results.length && !interactive.length ?
          <p>These are my contributions at BancApp, not freelance commissions.</p> : null}
      <form action={path} className={css.filter}>
        <label htmlFor="industry">Industry</label>
        <select id="industry" name="industry" key={selected || "all"} defaultValue={selected ? key(selected) : ""}>
          <option value="">All industries</option>
          {industries.map(name => <option key={name} value={key(name)}>{name} — {counts(name)}</option>)}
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

      {!!results.length && <section id="concepts">
        <h2>Interactive websites <span>({results.length})</span></h2>
        <p>Open any photo to explore the website. These are fictional examples, not client projects. Nothing is booked, sent or charged.</p>
        <div className={css.grid}>
          {results.map(({ name, id, industry, description, number }) => {
            const image = "/example-covers/" + id + ".jpg";
            return <article key={id}>
              <a id={"concept-" + id} href={path + "?" + (filter ? filter + "&" : "") + "demo=" + id}
                aria-label={number + " · " + name + " · " + industry + " · Open interactive website"}>
                <Image unoptimized src={image} width={1440} height={900} alt="" />
                <span className={styles.label}><b className={css.number}>{number}</b> {industry} · Fictional website</span>
                <h3>{name} →</h3>
              </a>
              <p>{description}</p>
              <a className={css.explore} aria-label={"Explore demo: " + name}
                href={path + "?" + (filter ? filter + "&" : "") + "demo=" + id}>Explore website →</a>
            </article>;
          })}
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
