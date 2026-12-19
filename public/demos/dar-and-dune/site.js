const $ = (id) => document.getElementById(id);
function setMenu(open) {
  $("nav").classList.toggle("shown", open);
  $("menu").textContent = open ? "Close" : "Menu";
  $("menu").setAttribute("aria-expanded", String(open));
}
$("menu").onclick = () => setMenu(!$("nav").classList.contains("shown"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
document.querySelector("header").addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});

if ($("view")) {
  const photos = [
    [
      "skyline",
      "Dubai at golden hour",
      "Warm evening light over a Dubai residential district, with high-rises beyond",
    ],
    ["creek", "Al Seef", "A shaded walkway under fabric sails in Al Seef"],
    ["canal", "Madinat Jumeirah", "Palms and a stone bridge beside the canal at Madinat Jumeirah"],
  ];
  let slide = 0;
  function turn(delta) {
    slide = (slide + delta + photos.length) % photos.length;
    const [file, caption, alt] = photos[slide];
    const img = $("view").querySelector("img");
    $("view").querySelector("source").srcset = "/demos/dar-and-dune/photos/" + (slide === 0 ? "skyline-small" : file) + ".jpg";
    img.src = "/demos/dar-and-dune/photos/" + file + ".jpg";
    img.alt = alt;
    $("caption").textContent = caption;
  }
  $("prev").onclick = () => turn(-1);
  $("next").onclick = () => turn(1);
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    hour: "2-digit",
    minute: "2-digit",
  });
  function clock() {
    $("clock").textContent = "Dubai · " + time.format(new Date());
  }
  clock();
  setInterval(clock, 30000);
  let compareText = "";
  function calculate() {
    const x = $("minA").valueAsNumber,
      y = $("minB").valueAsNumber;
    const a = $("a").value.trim(),
      b = $("b").value.trim();
    const n = +$("days").value;
    let total = 2 * n * Math.abs(x - y),
      result = "",
      reason = "";
    compareText = "";
    if (![x, y].every((v) => Number.isInteger(v) && v > 0 && v <= 300)) {
      result = "Check the journey times";
      reason = "Enter whole minutes between 1 and 300 for both routes.";
    } else if (!a || !b || a.toLowerCase() === b.toLowerCase()) {
      result = "Name two different areas";
      reason = "Use the names of your two neighbourhoods or buildings.";
    } else {
      const hours = Math.floor(total / 60),
        mins = total % 60;
      result = total
        ? [hours ? hours + " hr" : "", mins ? mins + " min" : ""].filter(Boolean).join(" ") + " a week"
        : "Same travel time";
      reason = total
        ? "Less time travelling from " + (x < y ? a : b) + ", assuming the return trip takes just as long."
        : "Compare the walk to the stop, parking and the return journey next.";
      compareText =
        a +
        " (" +
        x +
        " min) or " +
        b +
        " (" +
        y +
        " min), " +
        n +
        " round " +
        (n === 1 ? "trip" : "trips") +
        " per week. " +
        (total ? "Difference of " + result + "." : result + ".");
    }
    $("saving").textContent = result;
    $("reason").textContent = reason;
    $("bring").hidden = !compareText;
    tracks(a, b, x, y, n, Boolean(compareText));
  }
  document.querySelector(".planner").oninput = calculate;
  calculate();
  function tracks(a, b, x, y, n, valid) {
    $("tracks").replaceChildren();
    if (!valid) return;
    for (const [name, min, id] of [
      [a, x, "A"],
      [b, y, "B"],
    ]) {
      const bar = document.createElement("div"),
        mark = document.createElement("span"),
        line = document.createElement("i"),
        duration = document.createElement("b");
      bar.className = "track";
      bar.title = name;
      mark.textContent = id;
      line.style.width = (min / Math.max(x, y)) * 64 + "%";
      const t = min * 2 * n;
      duration.textContent =
        (Math.floor(t / 60) ? Math.floor(t / 60) + "h " : "") + (t % 60 ? (t % 60) + "m" : "");
      bar.append(mark, line, duration);
      $("tracks").append(bar);
    }
    $("bring").hash = "compare=" + encodeURIComponent(JSON.stringify([a, b, x, y, n]));
  }
  const areaButtons = [...document.querySelectorAll("[data-area]")];
  let pair = [];
  function openArea(i) {
    areaButtons.forEach((el, n) => {
      el.setAttribute("aria-expanded", String(n === i));
      $("field" + n).hidden = n !== i;
    });
    if (i >= 0) $("field" + i).scrollIntoView({ block: "nearest" });
  }
  function displayPair() {
    document.querySelector(".pair").hidden = !pair.length;
    $("selected").textContent =
      pair.length === 1 ? pair[0] + " selected. Pick one more area." : pair.join("   +   ");
    $("usepair").hidden = pair.length !== 2;
    document.querySelectorAll("[data-add]").forEach((el) => {
      el.textContent = pair.includes(el.dataset.add)
        ? "Remove from comparison"
        : pair.length === 2
          ? "Replace second area"
          : "Add to comparison +";
    });
  }
  areaButtons.forEach((el, i) => {
    el.onclick = () => openArea(el.getAttribute("aria-expanded") === "true" ? -1 : i);
    const panel = $("field" + i),
      add = panel.querySelector("[data-add]");
    panel.querySelector("[data-dismiss]").onclick = () => {
      openArea(-1);
      el.focus();
    };
    add.onclick = () => {
      const name = add.dataset.add;
      if (pair.includes(name)) pair = pair.filter((x) => x !== name);
      else pair = [...pair.slice(0, 1), name];
      displayPair();
      openArea(-1);
      if (pair.length === 2) $("usepair").focus();
      else el.focus();
    };
  });
  $("clear").onclick = () => {
    pair = [];
    displayPair();
    areaButtons[0].focus();
  };
  $("usepair").onclick = () => {
    if (pair.length !== 2) return;
    $("a").value = pair[0];
    $("b").value = pair[1];
    calculate();
  };
}
if ($("checklist")) {
  const tasks = [...document.querySelectorAll(".task input")];
  function update() {
    $("count").textContent = tasks.filter((i) => i.checked).length + " of " + tasks.length;
    $("papertext").textContent =
      "Home or building   " +
      ($("flat").value || "_______________________") +
      "\n\nQuestions for the agent\n" +
      $("notes").value;
  }
  document.querySelector(".sheet").oninput = update;
  $("print").onclick = () => {
    update();
    window.print();
  };
  window.addEventListener("beforeprint", update);
  $("reset").onclick = () => {
    const used = $("notes").value || $("flat").value || tasks.some((x) => x.checked);
    if (used && !window.confirm("Clear these viewing notes and all six checks?")) return;
    tasks.forEach((x) => (x.checked = false));
    $("notes").value = "";
    $("flat").value = "";
    update();
  };
  update();
  const tabs = [...document.querySelectorAll("[data-day]")];
  tabs.forEach(
    (el, i) =>
      (el.onclick = () =>
        tabs.forEach((btn, j) => {
          btn.setAttribute("aria-pressed", String(i === j));
          $("day" + j).hidden = j !== i;
        })),
  );
}
if ($("delay")) {
  const change = () => {
    const delay = +$("delay").value;
    $("delayLabel").textContent = delay + " min";
    $("delay").setAttribute("aria-valuetext", delay + " minutes");
    for (const [prefix, buffer] of [
      ["near", 5],
      ["route", 15],
    ]) {
      const minutes = 540 + delay - buffer;
      $(prefix + "Time").textContent =
        Math.floor(minutes / 60) + "." + String(minutes % 60).padStart(2, "0") + " am";
      $(prefix + "Gap").textContent =
        delay === buffer
          ? "Right on time"
          : Math.abs(delay - buffer) + " min " + (delay > buffer ? "late" : "early");
    }
  };
  $("delay").oninput = change;
  change();
}
if ($("desk")) {
  const call = $("desk").dataset.flow === "call",
    form = $("request");
  const original = $("stage").textContent;
  const field = (parent, heading, value) => {
    const p = document.createElement("p"),
      b = document.createElement("b");
    b.textContent = heading;
    p.append(b, document.createElement("br"), document.createTextNode(value));
    parent.append(p);
  };
  const tStart = new URLSearchParams(location.hash.slice(1));
  const dubai = new Date(Date.now() + 4 * 60 * 60 * 1000);
  const fmt = (d, options, locale = "en-GB") => d.toLocaleDateString(locale, { ...options, timeZone: "UTC" });
  const days = [];
  if (call) {
    if (location.hash === "#week") $("topic").selectedIndex = 2;
    if (tStart.has("compare")) {
      try {
        const [a, b, x, y, n] = JSON.parse(tStart.get("compare"));
        if (
          [a, b].every((t) => typeof t === "string" && t.length <= 45) &&
          [x, y, n].every((t) => Number.isInteger(t) && t > 0 && t <= 300) &&
          n <= 7
        ) {
          $("carried").textContent =
            a +
            " · " +
            x +
            " min each way\n" +
            b +
            " · " +
            y +
            " min each way\nWeekly difference · " +
            Math.abs(x - y) * 2 * n +
            " minutes over " +
            n +
            " round trips";
          $("journeys").hidden = false;
          $("message").value = "Could we compare these two journeys before we book viewings?";
        }
      } catch {
        $("journeys").hidden = true;
      }
    }
    if (tStart.has("compare") && location.protocol.startsWith("http"))
      history.replaceState(null, "", location.pathname + location.search);
    $("omit").onclick = () => ($("journeys").hidden = true);
    for (let o = 1; days.length < 5; o++) {
      const d = new Date(dubai.getTime() + o * 86400000);
      if ([0, 6].includes(d.getUTCDay())) continue;
      const label = document.createElement("label"),
        radio = document.createElement("input"),
        span = document.createElement("span"),
        b = document.createElement("b");
      const full = fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      radio.type = "radio";
      radio.value = days.length;
      radio.name = "day";
      radio.required = true;
      radio.setAttribute("aria-label", full);
      b.textContent = d.getUTCDate();
      span.append(fmt(d, { weekday: "short" }), b, fmt(d, { month: "short" }));
      label.append(radio, span);
      $("choices").append(label);
      days.push(d);
    }
  }
  const prompts = call
    ? [
        "We have one car and two school runs. Could we plan a viewing route for our first week?",
        "Can we fit three viewings into one morning and still try the school run?",
        "Our furniture arrives two days after we collect the keys. What should we arrange first?",
      ]
    : [
        "Can we shortlist two neighbourhoods before we fly to Dubai?",
        "We only have one Friday to visit homes. Can we prepare a route in advance?",
        "Can we plan the first week before we have a move-in date?",
        "Can we book a planning call without arranging viewings?",
      ];
  if ($("journeys").hidden) $("message").value = prompts[$("topic").selectedIndex];
  $("topic").onchange = () => {
    if (prompts.includes($("message").value)) $("message").value = prompts[$("topic").selectedIndex];
  };
  $("message").oninput = () => $("message").setCustomValidity("");
  let when = "",
    dateAR = "",
    topic = "",
    note = "",
    compare = "",
    whatsapp = false;
  function stage(s) {
    form.hidden = s !== 1;
    $("receipt").hidden = s !== 2;
    $("finish").hidden = s !== 3;
    $("stage").textContent = s === 1 ? original : s === 2 ? "02  /  Review" : "03  /  Preview";
    const next = s === 1 ? $("topic") : s === 2 ? $("reviewTitle") : $("finishTitle");
    next.focus({ preventScroll: true });
    $("desk").scrollIntoView({ block: "start" });
  }
  function preview(mode) {
    document
      .querySelectorAll("[data-view]")
      .forEach((btn) => btn.setAttribute("aria-pressed", String(mode === btn.dataset.view)));
    $("export").hidden = mode !== "office";
    $("export").open = false;
    const box = $("letter");
    box.replaceChildren();
    box.dir = mode === "arabic" ? "rtl" : "ltr";
    box.lang = mode === "arabic" ? "ar" : "en";
    if (mode === "arabic") {
      field(
        box,
        call ? "استلمنا طلب الاستشارة" : "استلمنا استفسارك",
        call
          ? "شكراً لك. سنراسلك عبر البريد الإلكتروني لتأكيد الموعد. لم يتم حجز الموعد بعد."
          : "شكراً لتواصلك معنا. سيرد فريقنا على سؤالك عبر البريد الإلكتروني.",
      );
      field(
        box,
        "الموضوع",
        ["اختيار الحي", "ترتيب زيارات المنازل", "الأسبوع الأول", "سؤال عن خدماتنا"][$("topic").selectedIndex],
      );
      if (call) field(box, "الوقت المفضّل بتوقيت دبي", dateAR);
      field(box, "معاينة فقط", "لم تُرسل أي رسالة.");
    } else if (mode === "office") {
      const record = {
        Type: call ? "Consultation" : "Enquiry",
        Name: "Alex Morgan",
        Email: "alex@example.com",
        Topic: topic,
        "Dubai time": call ? when : "",
        Status: call ? "Awaiting confirmation" : "Awaiting reply",
        Note: prompts[$("topic").selectedIndex],
      };
      const list = $("record");
      list.replaceChildren();
      Object.entries(record).forEach(([key, value]) => {
        if (value) field(list, key, value);
      });
      const csv = [Object.keys(record), Object.values(record)]
        .map((row) => row.map((col) => '"' + col.replaceAll('"', '""') + '"').join(","))
        .join("\r\n");
      $("sample").href = "data:text/csv;charset=utf-8," + encodeURIComponent("\uFEFF" + csv);
      field(box, "From", "Alex Morgan · alex@example.com");
      field(
        box,
        call ? "Consultation request · Awaiting confirmation" : "New enquiry · Awaiting reply",
        topic,
      );
      if (call) field(box, "Requested window", when);
      if (compare) field(box, "Journeys", compare);
      field(box, "Visitor note", note);
      field(
        box,
        "Next action",
        call ? "Check the diary and reply with an exact time." : "Reply to the question by email.",
      );
    } else if (whatsapp) {
      field(
        box,
        "Message preview",
        "Hello Dar & Dune, I’m interested in " + topic.toLowerCase() + ". " + note,
      );
    } else {
      field(
        box,
        call ? "Thanks for your request, Alex." : "Thanks for your question, Alex.",
        call
          ? "We’ve received your preferred time. We’ll email you to agree a specific time. Your appointment is still pending."
          : "We’ll get back to you by email. Here is a copy of your question.",
      );
      field(box, "Topic", topic);
      if (call) field(box, "Preferred time", when);
      field(box, "Your note", note);
      if (compare) field(box, "Your comparison", compare);
    }
  }
  form.onsubmit = (e) => {
    e.preventDefault();
    note = $("message").value.trim();
    if (!note) {
      $("message").setCustomValidity("Add one question to review.");
      $("message").reportValidity();
      return;
    }
    topic = $("topic").value;
    compare = $("journeys").hidden ? "" : $("carried").textContent;
    whatsapp = !call && $("channel").selectedIndex === 1;
    $("result").replaceChildren();
    field($("result"), "Topic", topic);
    if (call) {
      const d = days[+form.elements.day.value],
        period = form.elements.period.value;
      when =
        fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
        " · " +
        period +
        " (Dubai time)";
      dateAR =
        fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" }, "ar-AE") +
        " · " +
        { Morning: "صباحاً", Afternoon: "بعد الظهر", Evening: "مساءً" }[period];
      field($("result"), "Preferred window", when);
    }
    if (compare) field($("result"), "Your comparison", compare);
    field($("result"), "Your note", note);
    field(
      $("result"),
      whatsapp ? "Channel" : "Reply address",
      whatsapp ? "WhatsApp preview" : "Alex Morgan · alex@example.com",
    );
    $("simulate").textContent = whatsapp ? "Preview WhatsApp text" : "Preview emails";
    stage(2);
  };
  $("simulate").onclick = () => {
    $("finishTitle").textContent = whatsapp ? "Your message." : "Email previews.";
    $("outcome").textContent = whatsapp
      ? "This example won’t open WhatsApp or contact anyone."
      : "Sample messages only. No email was sent or appointment reserved.";
    document.querySelector(".mailtabs").hidden = whatsapp;
    preview("visitor");
    stage(3);
  };
  document.querySelectorAll("[data-view]").forEach((el) => (el.onclick = () => preview(el.dataset.view)));
  $("edit").onclick = $("again").onclick = () => stage(1);
  $("restart").onclick = () => {
    form.reset();
    $("journeys").hidden = true;
    $("message").value = prompts[0];
    stage(1);
  };
}
