import { himandi } from "./site";

export type Question = readonly [
  question: string,
  answer: string,
  more?: { href: string; label: string },
];

type Service = {
  slug: string;
  name: string;
  description: string;
  intro: string;
  example: string;
  image: string;
  alt: string;
  proof: { label: string; href: string }[];
  firstStep: string;
  questions: Question[];
};

export const services = [
  {
    slug: "web-development",
    name: "Website development",
    description: "A website for a local business or independent professional, with examples of your work and a clear way to enquire.",
    intro: "If someone hears about you from a friend, what should they see first? I build websites that show what you do, who you help and how to get in touch.",
    example: "For Rajat Rathore’s portfolio, I put the campaigns he worked on at the centre of the site. A 3D character guides visitors through the work. For a service business, a few good photos and a clear description of each job might do more.",
    image: "/rajat-desktop.jpg",
    alt: "Rajat Rathore’s marketing portfolio on desktop",
    proof: [
      { label: "Compare the desktop and phone views", href: "/#portfolios" },
      { label: "Try seven business examples", href: "/examples" },
    ],
    firstStep: "Send a link to your current site if you have one, one example of your work and the question customers ask you most often.",
    questions: [
      ["Can we start with a single page?", "Yes. If you offer one main service, a short explanation, a few examples and a way to call or email may be enough."],
      ["Do I need a new website if I already have one?", "Not necessarily. If customers can’t find a service or the enquiry button is hard to use on a phone, I’d start by looking at that page."],
    ],
  },
  {
    slug: "python-development",
    name: "Python development & API integration",
    description: "Python backends using Django and FastAPI. Connect payments, import records or give an existing app an API.",
    intro: "As a freelance Python developer, I build what happens after someone clicks a button. That might mean checking a payment, reserving stock or making sure a repeated request doesn’t create a second order.",
    example: "For HIM&I, I used Django REST Framework and PostgreSQL to hold stock at checkout. The store waits for confirmation from Cashfree before it marks an order as paid. For my internal testing tool, I used FastAPI.",
    image: "/qa-runs.png",
    alt: "Test runs in my FastAPI testing tool, shown with demo data",
    proof: [
      { label: "How checkout works", href: himandi.links.writeup },
      { label: "Inside the FastAPI tool", href: "/work/qa-automation" },
    ],
    firstStep: "Describe one action that needs to work across two systems. A sample input and the result you expect are helpful. Leave out credentials and personal data.",
    questions: [
      ["Can you work with an existing app?", "I can review how it works today and what needs to change. If the current app exposes the right data, a small integration may be enough."],
      ["What if an API stops responding?", "That depends on the action. A report can often wait and retry. For a payment, I’d check its status first so a timeout doesn’t lead to a second charge."],
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce development",
    description: "An online store with mobile checkout, payments, stock updates and a practical order screen for the people packing each sale.",
    intro: "I connect checkout to inventory for small online stores. Customers can order from a phone, and the person packing the order can see what’s paid for, what’s in stock and what to send.",
    example: "HIM&I sells fragrances. A damaged bottle can still appear in the purchase records, so I gave staff a separate count for stock they can sell. Checkout uses that count.",
    image: "/himandi-store.jpg",
    alt: "Two bottles from the HIM&I fragrance collection",
    proof: [{ label: "Read the HIM&I store story", href: himandi.links.writeup }],
    firstStep: "Walk me through a typical order, from the product list to delivery. Include how you take payments and where you keep your stock count.",
    questions: [
      ["Can my team update products and stock?", "Yes. In the HIM&I store the team can edit product details, check stock and see which orders still need packing. We can choose the controls your staff need."],
      ["Can you connect online payments?", "Yes. I’ve integrated Cashfree. For your store, we’d check which provider you use, what it supports and how your team handles failed payments and refunds."],
    ],
  },
  {
    slug: "business-software",
    name: "Custom business software",
    description: "Internal dashboards and approval tools for teams that need to see who changed a record, what’s pending and what happens next.",
    intro: "If three people have different copies of a spreadsheet, even a simple question like “Who approved this?” takes time to answer. I build shared tools around those handoffs.",
    example: "In AuditReady HRMS, one person prepares payroll and another checks it. A reviewer can inspect the figures, send a run back or approve it. The history shows the action, the person and the time.",
    image: "/hrms-approvals.png",
    alt: "AuditReady approval queue with fictional payroll records",
    proof: [{ label: "Follow a payroll decision", href: "/work/auditready-hrms" }],
    firstStep: "Pick one decision your team has to make every week. Who prepares it, who checks it and what should happen if a detail is wrong?",
    questions: [
      ["Do we have to replace our spreadsheets?", "No. A useful first step might be to keep your existing file and add a screen that checks the figures or shows the items waiting for review."],
      ["Can different people have different access?", "Yes. We can decide who can view, edit, approve and export each kind of record, then test those permissions with sample accounts."],
    ],
  },
  {
    slug: "qa-automation",
    name: "QA & workflow automation",
    description: "Repeatable website and API tests, release checks and reports that show which step failed and what your team should check next.",
    intro: "If your team keeps test steps in a spreadsheet, I can use Python to turn those rows into repeatable website or API checks. The report shows which step failed and what the tester expected.",
    example: "My internal QA tool reads test cases from Excel. Once screens and API calls are mapped, a tester can run the checks again and see exactly where a step failed. The screenshots use demo data.",
    image: "/qa-overview.png",
    alt: "QA dashboard with sample test coverage and failure counts",
    proof: [
      { label: "See an Excel test run", href: "/work/qa-automation" },
      { label: "See the release checks", href: "/work/devsecops" },
    ],
    firstStep: "Choose a task you repeat, such as checking a checkout after every release. Send the steps and what a correct result looks like, using made-up data.",
    questions: [
      ["Can we reuse our Excel test cases?", "Often, yes. I’d check a few rows for clear steps and expected results, then map those steps to the website or API before automating a larger set."],
      ["Which tests should stay manual?", "Keep people involved where judgement matters, like deciding whether an error message makes sense. Automate predictable checks such as a total, a status change or a missing field."],
    ],
  },
] as const satisfies readonly Service[];
