import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { himandi, profile } from "@/data/site";
import styles from "./portfolio.module.css";
import PrivacyNote from "./PrivacyNote";

export function Portfolio({ children, detailedContact = false }: { children: ReactNode; detailedContact?: boolean }) {
  return (
    <div className={styles.paper}>
      <div className={styles.wrap}>
        <a className={styles.skip} href="#content">Skip to content</a>
        <header className={styles.header} id="top">
          <Link className={styles.brand} href="/">
            <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M4 4v24M26 4 9 16l17 12" stroke="currentColor" strokeWidth="4" />
              <circle cx="25" cy="16" r="3.5" fill="var(--accent)" />
            </svg>
            {profile.name}
          </Link>
          <nav aria-label="Main">
            <Link href="/#work">Projects</Link>
            <Link href="/services">Services</Link>
            <Link href="/examples/websites" prefetch={false}>Examples</Link>
            <Link href="/#about">About</Link>
            <Link href="/engineering" prefetch={false}>Engineering</Link>
            <a className={styles.button} href="#contact">Get in touch <span aria-hidden="true">↓</span></a>
          </nav>
        </header>
        <main id="content">{children}</main>
        <footer id={detailedContact ? "site-footer" : "contact"} className={styles.footer}>
          {detailedContact ? (
            <div className={styles.contacts}>
              <Link href="/faq">Project FAQs</Link>
              <Link href="/examples">Try the demos</Link>
              <Link href="/guides">Business guides</Link>
              <Link href="/agencies">For agencies</Link>
              <a href="#top">Back to top ↑</a>
            </div>
          ) : (
            <>
              <h2>What are you working on?</h2>
              <p>Tell me what you need, who it’s for and when you’d like to start.</p>
              <a className={styles.email} href={`mailto:${profile.email}`}>{profile.email} ↗</a>
              <div className={styles.contacts}>
                <span>{profile.location}</span>
                <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
                <a href={profile.linkedin}>LinkedIn</a>
                <a href={profile.github}>GitHub</a>
                <a href={profile.resume}>Résumé</a>
                <Link href="/faq">Project FAQs</Link>
                <Link href="/examples">Try the demos</Link>
                <Link href="/guides">Business guides</Link>
                <Link href="/agencies">For agencies</Link>
                <a href="#top">Back to top ↑</a>
              </div>
            </>
          )}
          <PrivacyNote />
        </footer>
      </div>
    </div>
  );
}

export function StorePhoto({ wide = false }: { wide?: boolean }) {
  return (
    <Image
      src="/himandi-store.jpg"
      alt="Two HIM&I perfume bottles on a sunlit stone ledge"
      width={1774}
      height={887}
      sizes={wide ? "(max-width: 1200px) 100vw, 1120px" : "(max-width: 760px) 100vw, (max-width: 1200px) 54vw, 600px"}
      className={wide ? styles.banner : styles.photo}
      preload
    />
  );
}

export function StoreLink() {
  return (
    <a className={styles.link} href={himandi.links.demo} target="_blank" rel="noopener noreferrer">
      Visit the store <span aria-hidden="true">↗</span>
    </a>
  );
}
