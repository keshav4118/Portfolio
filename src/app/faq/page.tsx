import Link from "next/link";
import { Portfolio } from "@/components/Portfolio";
import { Questions } from "@/components/Services";
import styles from "@/components/portfolio.module.css";
import { pageMetadata } from "@/data/metadata";
import { profile, himandi } from "@/data/site";
import type { Question } from "@/data/services";

export const metadata = pageMetadata(
  "/faq", "Hiring a freelance developer: project FAQs",
  "Questions about working with Keshav Sharma on websites, Python, payments and automation. See project examples and what to send for an estimate.",
);

const work: Question[] = [
  ["What does Keshav Sharma build?",
    "I build websites and online stores, plus the software behind them. That might be an order dashboard, a payment integration or a tool that checks whether a release is ready.",
    { href: "/services", label: "Compare services" }],
  ["Do you take on freelance Python projects?",
    "Yes. I use Django and FastAPI to build backends, connect existing apps and automate repeatable tasks. Tell me which part of your system you want to change.",
    { href: "/services/python-development", label: "Python development and APIs" }],
  ["Can we work together from another country?",
    `Yes, I’m based in ${profile.location} and available for remote freelance projects. Send your time zone and any meetings you need me to join. We can agree on overlap, written updates and how you’ll review the work.`],
  ["Can you build a website for a small business?",
    "Yes. For a first site, I’d start with your services, photos of your work and a simple way to enquire from a phone. If you already have a site, send me the page customers struggle with.",
    { href: "/services/web-development", label: "Website options" }],
  ["Which projects show your experience?",
    "I built the HIM&I fragrance store and Rajat Rathore’s portfolio. My software projects include a QA tool and AuditReady HRMS. On the engineering page I separate my own projects from work I did as part of a team.",
    { href: "/engineering", label: "See my technical work" }],
];

const capabilities: Question[] = [
  ["Can you add a payment gateway to my website?",
    "Yes. I connected HIM&I’s checkout to Cashfree. For an existing site, I’d first check your platform, your payment provider and what should happen if a payment fails or a customer asks for a refund.",
    { href: "/services/ecommerce", label: "Online store development" }],
  ["Can we manage products, orders and stock ourselves?",
    "Yes. In the HIM&I store, staff can change product details, check orders and confirm how many bottles are available to sell. The checkout uses that count, so a damaged bottle doesn’t appear available.",
    { href: himandi.links.writeup, label: "See how the inventory works" }],
  ["Can you automate work we do in spreadsheets?",
    "Yes. My QA tool turns Excel test cases into repeatable website and API checks. For your workflow, a sample file with made-up rows and one expected result is a good starting point.",
    { href: "/work/qa-automation", label: "From Excel to automated tests" }],
  ["Can you build a dashboard with approvals for my team?",
    "Yes. For example, in AuditReady HRMS one person prepares payroll and another checks it. The team can look up who approved a run or sent it back.",
    { href: "/work/auditready-hrms", label: "See the approval process" }],
  ["Do we need AI to automate a task?",
    "Not always. If a rule gives the right answer every time, I’d use that rule. AI can help draft a first version from a written brief, but someone still needs to check the result.",
    { href: "/work/ai-development", label: "What my AI prototype could and couldn’t do" }],
];

const questions: Question[] = [
  ["How can I discuss a project with you?",
    `Email me at ${profile.email} with a few lines about what you need and any deadline. If you’re replacing an existing process, tell me what happens today and what you’d like to change.`,
    { href: "#contact", label: "Email and phone details" }],
  ["What should I send for an estimate?", "Tell me who will use the site or tool, what they need to do and where they get stuck today. A link or a screenshot with private details removed is useful. Please don’t email passwords or customer records."],
  ["How much will it cost?", "A simple site with an enquiry link is a different job from a shop with payments and stock control. List the features you need on day one and any tools they must connect to. Ask for build costs and ongoing costs such as hosting to be shown separately."],
  ["How soon can we launch?", "That depends on the first release, the content you already have and any outside approvals, such as a payment account. If a date matters, share it early so we can decide what can wait."],
  ["Can I start small and add to it later?", "Yes. For instance, a first version could show your products and let customers enquire. Adding checkout later would also mean planning stock, payments and delivery."],
  ["Who will own the code and hosting accounts?", "Agree this in writing before work begins. The agreement should name who owns the code, who controls the domain and hosting, and which third-party licences or subscriptions you’ll need."],
  ["What happens after launch?", "Decide who will publish updates, check backups and handle problems. If you want ongoing help, include the work, response times and cost in the scope rather than assuming support is included."],
];

export default function FAQPage() {
  return (
    <Portfolio>
      <article className={styles.chapter}>
        <Link href="/services" className={styles.link}>← Services</Link>
        <h1>Hiring a freelance developer</h1>
        <p className={styles.lead}>What I build, how we can work together and what to include in your first message.</p>
        <div className={styles.actions}>
          <a className={styles.link} href="#working-together">Working together</a>
          <a className={styles.link} href="#features">Specific features</a>
          <a className={styles.link} href="#planning">Costs and timing</a>
        </div>
        <section id="working-together" className={styles.about}>
          <h2>Working together</h2>
          <Questions items={work} />
        </section>
        <section id="features" className={styles.about}>
          <h2>What’s possible?</h2>
          <Questions items={capabilities} />
        </section>
        <section id="planning" className={styles.about}>
          <h2>Planning a project</h2>
          <Questions items={questions} />
        </section>
        <a href="#contact" className={styles.button}>Ask about your project</a>
      </article>
    </Portfolio>
  );
}
