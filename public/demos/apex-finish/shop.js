"use strict";
const $ = (id) => document.getElementById(id);
const all = (selector) => Array.from(document.querySelectorAll(selector));
function menu(show) {
  $("nav").classList.toggle("open", show);
  $("menu").setAttribute("aria-expanded", String(show));
  $("menu").setAttribute("aria-label", show ? "Close menu" : "Open menu");
}
$("menu").onclick = () => menu(!$("nav").classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("nav").classList.contains("open")) {
    menu(false);
    $("menu").focus();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) menu(false);
});
if ($("film")) {
  const photos = [
    ["wash", "The rinse", "A detailer rinsing a truck in a wash bay"],
    ["mitt", "Hand wash", "A wash mitt working across the soapy hood"],
    ["coupe", "Ready for pickup", "A vintage coupe in a garage under warm lights"],
  ];
  let index = 0,
    start;
  const turn = (step) => {
    index = (index + step + photos.length) % photos.length;
    const [file, name, desc] = photos[index];
    const film = $("film"),
      img = film.querySelector("img");
    film.querySelector("source").srcset = "/demos/apex-finish/photos/" + (file === "wash" ? "wash-phone" : file) + ".jpg";
    img.src = "/demos/apex-finish/photos/" + file + ".jpg";
    img.alt = desc;
    film.dataset.shot = file;
    $("scene").textContent = "0" + (index + 1) + "  /  " + name;
  };
  $("prev").onclick = () => turn(-1);
  $("next").onclick = () => turn(1);
  const hero = document.querySelector(".hero");
  hero.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  hero.addEventListener(
    "touchend",
    (e) => {
      if (!start) return;
      const t = e.changedTouches[0],
        dx = t.clientX - start.clientX,
        dy = t.clientY - start.clientY;
      if (Math.abs(dx) > 60 && Math.abs(dy) < 35) turn(dx < 0 ? 1 : -1);
      start = null;
    },
    { passive: true },
  );
  const points = all("[data-point]");
  points.forEach(
    (b) =>
      (b.onclick = () => {
        const current = b.dataset.point;
        points.forEach((el) => el.setAttribute("aria-pressed", String(current === el.dataset.point)));
        for (let i = 0; i < 4; i++) $("note" + i).hidden = i !== Number(current);
      }),
  );
}
if ($("ticket")) {
  const rides = all("[name=ride]"),
    jobs = all("[name=job]");
  const cars = ["Coupe or sedan", "Crossover or wagon", "Large SUV or truck"],
    slugs = ["sedan", "wagon", "truck"];
  const menu = {
    outside: [
      "Exterior",
      95,
      90,
      "exterior",
      "Hand wash, wheels, exterior glass and protective sealant. Choose a full detail if the cabin also needs work.",
    ],
    inside: [
      "Interior",
      135,
      120,
      "interior",
      "Deep vacuum, fabric spot treatment, trim, vents and inside glass. Loose hair is included. Add embedded pet hair only if it’s worked into the carpet.",
    ],
    both: [
      "Full detail",
      210,
      180,
      "finish",
      "We’ll clean the cabin, wash the body and wheels, seal the paint and check the finish. The size adjustment applies once.",
    ],
  };
  const clock = (n) =>
    (Math.floor(n / 60) % 12 || 12) + ":" + String(n % 60).padStart(2, "0") + (n < 720 ? " am" : " pm");
  const set = (id, txt) => ($(id).textContent = txt);
  let receipt = "";
  function update(write = true) {
    const k = rides.findIndex((r) => r.checked),
      fee = Number(rides[k].value),
      job = jobs.find((j) => j.checked).value;
    const [service, base, minutes, photo, desc] = menu[job];
    const unavailable = job === "outside";
    if (!unavailable || !write) $("removed").hidden = true;
    if (unavailable && $("extra").checked) {
      $("extra").checked = false;
      $("removed").hidden = false;
    }
    $("option").hidden = unavailable;
    $("extra").disabled = unavailable;
    const pet = $("extra").checked;
    const total = base + fee + (pet ? 30 : 0);
    const duration = minutes + k * 15 + (pet ? 30 : 0);
    const begin = Number($("arrival").value);
    const end = clock(begin + duration);
    const length = Math.floor(duration / 60) + " hr" + (duration % 60 ? " " + (duration % 60) + " min" : "");
    $("treatment").src = "/demos/apex-finish/photos/" + photo + ".jpg";
    $("fur").hidden = !pet;
    set("base", "$" + base);
    set("line", service);
    set("name", service);
    set("included", desc);
    set("car", cars[k]);
    set("size", fee ? "$" + fee : "Included");
    set("price", "$" + total);
    set("in", clock(begin));
    set("out", end);
    set("time", length + " on site");
    set("quickPrice", "$" + total);
    set("quickTime", "Ready around " + end);
    set(
      "difference",
      job === "both"
        ? "Together you save $" +
            (20 + fee) +
            " and " +
            (30 + k * 15) +
            " minutes compared with two separate visits."
        : "Add the " +
            (job === "outside" ? "interior" : "exterior") +
            " service in the same visit for $" +
            (210 - base) +
            " more.",
    );
    set("feedback", "");
    $("plain").hidden = true;
    const parts = [job, slugs[k]];
    if (pet) parts.push("pet");
    if (begin !== 540) parts.push(String(begin));
    const hash = parts.length === 2 && k === 0 ? job : parts.join("/");
    const link = location.origin + location.pathname + "#" + hash;
    if (write) {
      if (location.protocol.startsWith("http")) history.replaceState(null, "", "#" + hash);
      else if (location.hash !== "#" + hash) location.replace("#" + hash);
    }
    receipt = [
      "Apex Finish · Austin, TX",
      cars[k] + " · " + service + " $" + base,
      fee ? "Vehicle size $" + fee : "",
      pet ? "Pet hair removal $30" : "",
      "Estimated total $" + total + " USD",
      "Drop off " + clock(begin) + " · Ready around " + end + " (Austin time)",
      length + " on site",
      "Sample estimate only. No reservation.",
      location.protocol.startsWith("http") ? link : "",
    ]
      .filter(Boolean)
      .join("\n");
  }
  function fromHash() {
    if (location.hash === "#ticket" || location.hash === "#main" || location.hash === "#top") return;
    const [service, car, ...rest] = location.hash.slice(1).split("/");
    jobs.find((el) => el.value === (Object.hasOwn(menu, service) ? service : "both")).checked = true;
    rides[Math.max(0, slugs.indexOf(car))].checked = true;
    $("extra").checked = service !== "outside" && rest.includes("pet");
    $("arrival").value =
      rest.find((v) => Array.from($("arrival").options).some((opt) => opt.value === v)) || "540";
    update(false);
  }
  document.querySelector(".options").addEventListener("change", () => update());
  $("reset").onclick = () => {
    jobs[2].checked = true;
    rides[0].checked = true;
    $("extra").checked = false;
    $("arrival").value = "540";
    update();
    rides[0].focus();
    document.querySelector(".options").scrollIntoView({ block: "start" });
  };
  $("print").onclick = () => window.print();
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(receipt);
      set("feedback", "Estimate copied.");
    } catch {
      $("plain").hidden = false;
      $("plain").value = receipt;
      $("plain").focus();
      $("plain").select();
      set("feedback", "Select and copy the estimate below.");
    }
  };
  $("ticket").tabIndex = -1;
  document.querySelector(".phoneTotal").onclick = (e) => {
    e.preventDefault();
    $("ticket").focus({ preventScroll: true });
    $("ticket").scrollIntoView({ block: "start" });
  };
  window.addEventListener("hashchange", fromHash);
  update(false);
  fromHash();
}
