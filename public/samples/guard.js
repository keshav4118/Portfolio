// Runs first, inside the opaque sandbox. Never store form input or use real browser storage.
(() => {
  const host = location.origin;
  const send = data => parent.postMessage(data, host);
  const memory = new Map();
  const bag = /^(?:kit:[\w-]+:bag|tomari:box|landslide\.bag\.v1|frostpaw-kit-v1)$/;
  const storage = {
    getItem: key => memory.get(key) ?? null,
    setItem(key, value) {
      memory.set(key, String(value));
      if (bag.test(key)) send({type:"basket", key, value:String(value)});
    },
    removeItem(key) { memory.delete(key); if (bag.test(key)) send({type:"basket",key,value:"[]"}); },
    clear() { memory.clear(); }
  };
  const notice = () => {
    let msg = document.getElementById("sample-notice");
    if (!msg) {
      msg = document.createElement("div");
      msg.id = "sample-notice";
      msg.setAttribute("role", "status");
      msg.style.cssText = "position:fixed;z-index:2147483647;bottom:12px;left:5%;max-width:90%;padding:12px;background:#201e1a;color:#fff;font:16px/1.4 system-ui;pointer-events:none";
      (document.querySelector("dialog[open]") || document.body).append(msg);
    }
    msg.textContent = "Demo only. No external action taken.";
    setTimeout(() => msg.remove(), 2800);
  };
  for (const key of ["localStorage","sessionStorage"]) Object.defineProperty(window,key,{value:storage});
  Object.defineProperty(navigator,"clipboard",{value:undefined});
  Object.defineProperty(navigator,"share",{value:undefined});
  window.print = window.open = notice;
  document.execCommand = () => false;
  HTMLFormElement.prototype.submit = notice;
  const safe = a => {
    const url = new URL(a.href,location.href);
    return !a.hasAttribute("download") && !a.target && url.origin === location.origin &&
      url.pathname.startsWith(location.pathname.split("/").slice(0,3).join("/")+"/") &&
      /\.html$/.test(url.pathname);
  };
  const block = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  for (const type of ["click","auxclick"]) addEventListener(type,e=>{
    // No native submissions, even if a source page has no submit listener.
    // The hotel date picker routes only fixed sample dates and a guest count.
    const button = e.target.closest?.("button,input");
    if(e.target.closest?.("[data-close-model]")) {
      e.target.closest("dialog")?.close();
      return;
    }
    if (button?.form && ["submit","image"].includes(button.type)) {
      e.preventDefault();
      if (type==="click" && button.form.id==="dk" && location.pathname==="/samples/74/index.html") {
        button.form.dispatchEvent(new SubmitEvent("submit",{bubbles:true,cancelable:true,submitter:button}));
      } else notice();
      return;
    }
    const a = e.target.closest?.("a");
    if (e.target.closest?.("[data-inert-action],#copyBtn,[data-t=copy]") ||
        (a && a.hasAttribute("href") && !safe(a))) {
      block(e); notice();
    }
  },true);
  // Detached download links do not bubble to window.
  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function() { if (safe(this)) click.call(this); else notice(); };
  addEventListener("submit",e=>e.preventDefault(),true);
  for (const type of ["beforeinput","paste","drop","dragover"]) addEventListener(type,block,true);
  const lock = node => {
    if (!(node instanceof Element)) return;
    const selector = "input,textarea,form,[contenteditable],a[href]";
    for(const el of [ ...(node.matches(selector)?[node]:[]), ...node.querySelectorAll(selector)]) {
      if (el.matches("a")) {
        if(!safe(el)) {
          el.removeAttribute("download"); el.removeAttribute("target");
          el.href = "#"; el.dataset.inertAction = "true";
        }
      } else if (el.matches("form")) {
        el.autocomplete = "off"; el.removeAttribute("action");
      } else if (el.hasAttribute("contenteditable")) el.contentEditable = "false";
      else if (el.type === "file") el.disabled = true;
      else if (!["button","submit","reset","hidden","checkbox","radio","range","color"].includes(el.type)) {
        el.autocomplete = "off"; el.readOnly = true;
        if(!el.value) {
          const sample = {email:"visitor@example.invalid",tel:"0000000000",text:"Sample guest",
            search:"",textarea:"Sample note",url:"https://example.invalid", time:"12:00",
            date:"2030-01-02","datetime-local":"2030-01-02T11:00"};
          if(el.id==="al" || /allerg|health|symptom/i.test(el.name+" "+el.placeholder))continue;
          el.value = sample[el.type] || "";
        }
      }
    }
  };
  new MutationObserver(records => records.forEach(r=>r.addedNodes.forEach(lock)))
    .observe(document.documentElement,{childList:true,subtree:true});
  let started = false;
  addEventListener("message", async e => {
    if (e.source===parent && e.origin===host && e.data?.type==="basket-received" &&
        e.data.key==="tomari:box" && window.sampleBoxPending) location.href=new URL("box.html",location.href).href;
    if (e.source===parent && e.origin===host && e.data?.type==="basket-received" &&
        e.data.key==="landslide.bag.v1" && window.sampleBagPending) location.href=new URL("bag.html",location.href).href;
    if (started || e.source!==parent || e.origin!==host || e.data?.type!=="sample-start") return;
    started = true;
    for (const [key,value] of e.data.entries) if(bag.test(key)) memory.set(key,value);
    for (const inert of document.querySelectorAll('script[type="application/x-sample"]')) {
      const script = document.createElement("script");
      if (inert.src) await new Promise((resolve,reject)=>{
        script.onload=resolve; script.onerror=reject; script.src=inert.src; inert.replaceWith(script);
      });
      else { script.textContent = inert.textContent; inert.replaceWith(script); }
    }
    document.dispatchEvent(new Event("DOMContentLoaded",{bubbles:true}));
    window.dispatchEvent(new Event("load"));
    send({type:"sample-loaded"});
  });
  document.addEventListener("DOMContentLoaded",()=>{lock(document.documentElement);send({type:"sample-ready"});},{once:true});
})();

