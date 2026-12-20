import Link from "next/link";
import { notFound } from "next/navigation";
import { Portfolio } from "@/components/Portfolio";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";
import { guides } from "@/data/guides";
import { profile } from "@/data/site";

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));
const lookup = (slug: string) => guides.find(g => g.slug === slug) ?? notFound();

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  const guide = lookup((await params).slug);
  return pageMetadata("/guides/" + guide.slug, guide.title, guide.answer);
}

export default async function Guide({ params }: PageProps<"/guides/[slug]">) {
  const guide = lookup((await params).slug);
  return <Portfolio>
    <article className={styles.chapter}>
      <div className={styles.prose}>
        <Link className={styles.link} href="/guides">← Business guides</Link>
        <h1>{guide.title}</h1>
        <p className={styles.label}>By {profile.name}</p>
        <p className={styles.lead}>{guide.answer}</p>
        {guide.sections.map(([heading, text]) => <section key={heading}>
          <h2>{heading}</h2><p>{text}</p>
        </section>)}
        <Link className={styles.link} href={guide.link}>{guide.label} →</Link>
      </div>
    </article>
  </Portfolio>;
}
