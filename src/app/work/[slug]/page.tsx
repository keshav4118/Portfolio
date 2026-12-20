import Link from "next/link";
import { notFound } from "next/navigation";
import { Portfolio } from "@/components/Portfolio";
import { ProjectGallery } from "@/components/projects/ProjectScreens";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";
import { projects } from "@/data/site";

export const dynamicParams = false;

// HIM&I has its own page. Only publish the engineering writeups linked in the portfolio.
const studies = projects.flatMap((project) => {
  const { links, diagram, caseStudy, homepage } = project;
  if (!links?.writeup || !caseStudy || !diagram || !homepage) return [];
  return [{ project, path: links.writeup, diagram, caseStudy, homepage }];
});

export const generateStaticParams = () => studies.map(({ path }) => ({ slug: path.slice("/work/".length) }));

function studyFor(slug: string) {
  return studies.find(({ path }) => path === "/work/" + slug) ?? notFound();
}

type Props = PageProps<"/work/[slug]">;

export async function generateMetadata({ params }: Props) {
  const { path, project, homepage } = studyFor((await params).slug);
  return pageMetadata(path, project.name + " case study", homepage.summary);
}

export default async function WorkPage({ params }: Props) {
  const { project, diagram, caseStudy } = studyFor((await params).slug);
  const testing = diagram === "qa-platform" || diagram === "devsecops";
  const lesson = {
    "qa-platform": "Choose a test you run before every release. If it fails, can the person who wrote the spreadsheet identify the exact step without asking a developer?",
    agents: "Give two people the same feature brief. If they disagree on what a booking means, settle that question before giving it to an AI coding tool.",
    hrms: "Pick a sample pay run. Ask a colleague to trace one deduction back to its calculation and identify who signed off. That’s a useful first check before changing payroll software.",
    devsecops: "Pick the last build you shipped. Can you find its checks and explain what would have stopped that exact build from going live?",
  }[String(diagram)];
  const service = testing ? "qa-automation" : diagram === "hrms" ? "business-software" : "python-development";
  return (
    <Portfolio>
      <article className={styles.chapter}>
        <Link href="/#software" className={styles.link}>← Software projects</Link>
        <p className={styles.label}>{project.status}</p>
        <h1>{project.name}</h1>
        <p className={styles.lead}>{project.description}</p>
        <div className={styles.showcase}>
          <ProjectGallery id={diagram} />
        </div>
        <div className={styles.prose}>
          <h2>The problem</h2>
          <p>{caseStudy.context}</p>
          <p>{caseStudy.problem}</p>
          <h2>How I built it</h2>
          {caseStudy.approach.map(({ title, body }) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </section>
          ))}
          <h2>{diagram === "agents" ? "What the prototype showed" : "What changed"}</h2>
          {caseStudy.outcome.map((item) => <p key={item}>{item}</p>)}
          {lesson && <><h2>A check for your team</h2><p>{lesson}</p></>}
          <p><strong>Built with:</strong> {project.stack.join(", ")}.</p>
          <div className={styles.actions}>
            <Link className={styles.button} href={`/services/${service}`}>
              {testing ? "Explore QA automation" : diagram === "hrms" ? "Plan an internal tool" : "Explore Python development"}
            </Link>
            <Link className={styles.link} href={`/engineering#${diagram}`} prefetch={false}>Engineering details →</Link>
          </div>
        </div>
      </article>
    </Portfolio>
  );
}
