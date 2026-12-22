import { profile, projects, siteUrl } from "@/data/site";
import { services } from "@/data/services";
import { guides } from "@/data/guides";

export const dynamic = "force-static";

// A reading list generated from the same public services and project records as the site.
export function GET() {
  const lines = [
    "# Build With Keshav | " + profile.name,
    "",
    `> Freelance full-stack developer based in ${profile.location}, available for remote projects. I build websites, online stores and software for small teams, including the front end, Python back end and deployment.`,
    "",
    "## Working together",
    `- [Portfolio](${siteUrl}/): Selected projects and previous employment.`,
    `- [Services](${siteUrl}/services): Choose a project type and see an example.`,
    `- [Project FAQs](${siteUrl}/faq): Scope, estimates, timing, ownership and support.`,
    `- [Contact](${siteUrl}/#contact): Public email and phone details for project enquiries.`,
    "",
    "## Services",
    `- [Interactive examples](${siteUrl}/examples): Fictional demos, not client results.`,
    `- [Browse by industry](${siteUrl}/examples/websites): Project work and seven interactive demos using sample data.`,
    `- [Agency collaboration](${siteUrl}/agencies): Development support and scoped trials.`,
    ...services.map(s => `- [${s.name}](${siteUrl}/services/${s.slug}): ${s.description}`),
    "",
    "## Business guides",
    `- [All guides](${siteUrl}/guides)`,
    ...guides.map(g => `- [${g.title}](${siteUrl}/guides/${g.slug})`),
    "",
    "## Work examples",
    ...projects.flatMap(p => p.links?.writeup
      ? [`- [${p.name}](${siteUrl}${p.links.writeup}): ${p.status}. ${p.tagline}.`]
      : []),
    `- [Engineering portfolio](${siteUrl}/engineering): Python, Django, FastAPI, testing, and previous team projects.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
