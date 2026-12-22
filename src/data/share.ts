import { profile } from "./site";
import { guides } from "./guides";

// Hand-edited short headlines fit the image. Keys mirror the canonical paths.
export const cards = [
  { path: "/examples/websites", topic: "Website examples", headline: "Browse by industry", detail: "Project work and seven interactive demos" },
  { path: "/examples", topic: "Interactive examples", headline: "Try it yourself", detail: "Seven small business demos" },
  { path: "/agencies", topic: "For agencies", headline: "An extra developer", detail: "Python, integrations and release checks" },
  { path: "/guides", topic: "Business guides", headline: "Before you buy", detail: "Six software decisions for small teams" },
  ...guides.map(g => ({ path: "/guides/" + g.slug, topic: "Business guide", headline: g.short, detail: g.title })),
  { path: "/services", topic: "Services", headline: "Websites & software", detail: "What I can build for your team" },
  { path: "/faq", topic: "Project FAQs", headline: "Before we start", detail: "Estimates, timing and handover" },
  { path: "/services/python-development", topic: "Python development", headline: "Django & FastAPI", detail: "Connect payments, orders and stock" },
  { path: "/services/web-development", topic: "Web development", headline: "Business websites", detail: "Show your work and make it easy to enquire" },
  { path: "/services/ecommerce", topic: "E-commerce", headline: "Online stores", detail: "From mobile checkout to packing orders" },
  { path: "/services/business-software", topic: "Business software", headline: "Tools for your team", detail: "Track approvals and see what needs attention" },
  { path: "/services/qa-automation", topic: "QA automation", headline: "Repeatable checks", detail: "Test a website or API before release" },
  { path: "/work/qa-automation", topic: "QA automation · Case study", headline: "From Excel to tests", detail: "How my Python tool runs checks and reports bugs" },
  { path: "/work/ai-development", topic: "AI development · Prototype", headline: "When AI should stop", detail: "A development workflow with human review" },
  { path: "/work/auditready-hrms", topic: "AuditReady HRMS · Case study", headline: "Payroll approvals", detail: "Who checked a pay run and what changed?" },
  { path: "/work/devsecops", topic: "DevSecOps · Case study", headline: "Before a release", detail: "How a critical finding stops a build" },
].map(card => ({ ...card, file: card.path.slice(1).replaceAll("/", "-") + ".png" }));

export function shareImage(path: string) {
  const card = cards.find(item => item.path === path);
  if (!card) return undefined; // Existing file-based cards, including /engineering.
  return {
    url: "/share/" + card.file, width: 1200, height: 630, type: "image/png",
    alt: [profile.name, card.topic, card.headline, card.detail].join(" · "),
  };
}
