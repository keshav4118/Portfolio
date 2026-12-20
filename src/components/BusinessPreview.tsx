"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./portfolio.module.css";

const samples = {
  salon: {
    title: "Willow Studio", select: "Service", options: ["Haircut · 30 min", "Cut & colour · 90 min", "Spa treatment · 60 min"],
    extra: "Start time", choices: ["10:00 am", "2:00 pm"],
    describe: (i: number, j: number) => {
      const finish = [["10:30 am", "11:30 am", "11:00 am"], ["2:30 pm", "3:30 pm", "3:00 pm"]][j][i];
      return ["Appointment preview", "Finish by " + finish, "The salon would confirm this time before adding it to the calendar."];
    },
  },
  gym: {
    title: "North Lane Fitness", select: "First visit", options: ["Strength class", "Open gym", "Personal training"],
    extra: "Access", choices: ["Free trial", "Monthly plan"],
    describe: (i: number, j: number) => [
      j ? "Monthly membership" : "Trial request", ["Monday · 6 pm", "Weekdays · 7 am", "Friday · 5 pm"][i],
      j ? ["Eight group classes a month.", "Unlimited weekday visits.", "Four private sessions a month."][i]
        : "One introductory visit. Staff would check availability and confirm with you.",
    ],
  },
  restaurant: {
    title: "Cedar Kitchen", select: "Menu", options: ["Soup · $6", "Veggie wrap · $9", "Lunch combo · $13"],
    extra: "Portions", choices: ["1", "2", "3", "4"],
    describe: (i: number, j: number) => ["Pickup order", "$" + [6, 9, 13][i] * (j + 1) + " subtotal",
      (j + 1) + (j ? " portions" : " portion") + " · The kitchen would confirm pickup before payment."],
  },
  enquiries: {
    title: "Oak Street Repairs", select: "Job", options: ["New estimate", "Existing repair", "Warranty question"],
    extra: "Preferred reply", choices: ["Phone", "Email"],
    describe: (i: number, j: number) => ["Staff view · New enquiry", ["Estimator", "Repair desk", "Service manager"][i],
      (j ? "Email" : "Call") + " to confirm " + ["the job location and scope.", "the job number and collection date.", "the original repair date."][i]],
  },
  store: {
    title: "Clay & Kiln", select: "Stock on shelf", options: ["2 mugs", "4 mugs", "6 mugs"],
    extra: "In basket", choices: ["1 mug", "2 mugs", "3 mugs", "4 mugs"],
    describe: (i: number, j: number) => {
      const available = 2 * i + 1; // one reserved
      return ["One mug is already reserved", available > j ? (available - j - 1) + " left after sale" : "Check quantity",
        available > j ? "The reserved mug stays out of online stock." : "Only " + available + " available. Reduce the quantity before checkout."];
    },
  },
};

const subscribe = () => () => {};
export default function BusinessPreview({ kind }: { kind: keyof typeof samples }) {
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const sample = samples[kind];
  const [primary, setPrimary] = useState(0);
  const [secondary, setSecondary] = useState(0);
  const [label, value, detail] = sample.describe(primary, secondary);
  return (
    <div className={styles.ticket}>
      <p className={styles.label}>{sample.title} · Fictional</p>
      <div className={styles.fields}>
        {[
          { title: sample.select, items: sample.options, selected: primary, set: setPrimary },
          { title: sample.extra, items: sample.choices, selected: secondary, set: setSecondary },
        ].map(field => (
          <label key={field.title}>{field.title}
            <select disabled={!interactive} value={field.selected} onChange={event => field.set(Number(event.target.value))}>
              {field.items.map((item, index) => <option key={item} value={index}>{item}</option>)}
            </select>
          </label>
        ))}
      </div>
      <output aria-live="polite" aria-atomic="true">
        <span>{label}</span><strong>{value}</strong>{detail}
      </output>
      <noscript>Turn on JavaScript to update the preview.</noscript>
    </div>
  );
}
