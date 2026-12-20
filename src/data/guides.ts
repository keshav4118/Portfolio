export const guides = [
  {
    slug: "inventory", short: "Stock you can sell", title: "Can a small shop manage stock with a spreadsheet?",
    answer: "Yes, if the team can keep one record up to date. Start by separating what’s on the shelf from what a customer can actually buy.",
    sections: [
      ["Try one product first", "You count 12 bottles. Two are reserved for collection and one is damaged. The shelf count is 12, but the number you can offer today is nine. Keep those three figures separate instead of typing nine over yesterday’s count."],
      ["Leave a trail", "Record each change on a new row: date, product code, quantity, reason and order reference. A return doesn’t go back on sale until someone checks its condition. At closing, count the shelf and investigate any difference before correcting it."],
      ["When a sheet stops helping", "If a cashier and the online shop can promise the same last item, a faster spreadsheet won’t solve the timing problem. Try reserving the last unit in a test shop and buying it from a second session. Decide when to release an unpaid reservation, too."],
    ],
    link: "/work/himandi", label: "How I handled stock at HIM&I",
  },
  {
    slug: "duplicate-payments", short: "One order, two alerts", title: "What if a customer appears to pay twice?",
    answer: "Two notifications can describe a single payment. Check what happened at the payment provider and in your order records before treating the second alert as another sale.",
    sections: [
      ["Start with the references", "Match the order number, payment references and statuses. The same confirmed payment reported twice is different from two successful payments for the same order. A pending attempt is different again. Flag conflicting records for a person to reconcile."],
      ["Check what the shop did", "For one confirmed payment, look for one paid order, one stock change and one fulfilment request. Even if the order page looks fine, a second packing slip can still send the wrong signal to the warehouse."],
      ["Test without moving money", "In a test environment, replay the same sample confirmation twice, then try delivering both copies at once. Record the counts before and after. Also test a separate valid purchase to make sure your duplicate check doesn’t block genuine orders."],
    ],
    link: "/services/python-development#checkout-check", label: "See a checkout test I can run",
  },
  {
    slug: "when-to-use-a-crm", short: "Who owns the reply?", title: "When does a small team need a CRM?",
    answer: "A customer relationship management tool is useful when people lose track of who promised what. First test whether the team has agreed on a way to handle enquiries.",
    sections: [
      ["Run a handover test", "Imagine the person who answered yesterday’s calls is away today. Can someone else find the open quotes, the next step and when a reply is due? If they need to ask around, you’ve found a specific problem."],
      ["Start with five columns", "Use an enquiry reference, an owner, a stage, a next action and a due date. For example: Q17, workshop lead, quote sent, check the requested finish, Thursday. Give every open row one owner."],
      ["Buy for a reason", "Try this for a week. Count overdue replies and time spent copying information. If the sheet is working, keep it. If two people keep replying to the same request, test a shared inbox or CRM with assignment and history before building a custom system."],
    ],
    link: "/examples#enquiries", label: "Try routing a sample repair enquiry",
  },
  {
    slug: "excel-automation", short: "Less copying in Excel", title: "Which parts of an Excel job can I automate?",
    answer: "Start with the steps you repeat the same way every time. Keep the exceptions easy for a person to see, correct and run again.",
    sections: [
      ["Follow one weekly report", "Say you export orders on Friday, remove cancelled rows, group the rest by product and type totals into another file. Save a fictional copy of the input and the finished report. That pair tells a developer more than a description of every click."],
      ["Define a bad row", "Try a blank product code, an order number that appears twice and a return with a negative quantity. Write down which rows should stop the report and which belong in a separate review list. Don’t silently discard them."],
      ["Compare before switching", "Run both versions side by side. Compare the row count, totals by product and exceptions. Then import the same file again. If the totals double, the job isn’t ready. A formula or a saved query may be enough before you need Python."],
    ],
    link: "/work/qa-automation", label: "See how I used Excel to run software tests",
  },
  {
    slug: "online-booking", short: "Request or reserve?", title: "Does every small business need online booking?",
    answer: "No. A booking calendar works when you can promise a time. If the job needs a quote or a conversation first, a short request may be kinder to the customer.",
    sections: [
      ["Separate predictable work", "A standard 30-minute haircut may fit a calendar. A colour correction could need a consultation. Offer a slot for the first and a request for the second. Tell people clearly whether they have a confirmed appointment."],
      ["Keep what already works", "If your team already uses a booking service, start by linking to the right service and branch. Try it on a phone as a new visitor. Can you see the duration, location and how to change your plans before you commit?"],
      ["Check a busy day", "What happens if a caller asks for the same time a customer selects online? Decide which calendar has the final say and test the clash with sample visits. If staff must confirm every request, say so on the screen."],
    ],
    link: "/examples#salon", label: "Try a salon appointment preview",
  },
  {
    slug: "ai-or-automation", short: "Rules or AI?", title: "Should I use AI or ordinary automation?",
    answer: "Use a rule when you can write down the answer in advance. Try AI when the input varies and a person can check whether the suggestion makes sense.",
    sections: [
      ["Compare two jobs", "Putting an order on a packing list when its status becomes paid is a rule. Reading a long enquiry and suggesting whether it’s a new quote or an existing repair takes interpretation. You can combine both without letting a model make the final decision."],
      ["Build a small comparison", "Write ten fictional messages, including a cancellation, a vague question and one with two requests. Have a teammate label them. Compare a few keyword rules with an AI suggestion and record the mistakes, the review time and how often the system should have asked for help."],
      ["Set a stopping point", "A wrong category might delay a reply. A wrong cancellation could cost the customer a booking. Keep uncertain cases and consequential actions with a person. If checking the suggestions takes as long as doing the task, keep the simpler process."],
    ],
    link: "/work/ai-development", label: "See where my AI prototype pauses for review",
  },
] as const;
