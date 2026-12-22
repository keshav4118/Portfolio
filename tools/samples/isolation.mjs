import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";
const app=process.env.SAMPLE_PRODUCTION==="1"?"https://buildwithkeshav.com":"http://127.0.0.1:4388", server=app+"/samples";
for (const path of ["/75/index.html","/75/assets/source/","/62/reference/0-0.jpg","/_private/sources.md","/75/../package.json","/75/screenshots/latest.jpg"]) {
  assert.equal((await fetch(server+path)).status,404,path);
}
for(const engine of [chromium,webkit]){
  const browser=await engine.launch();
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
    const events=[];
    page.on("popup",p=>{events.push("popup");p.close()});
    page.on("download",()=>events.push("download"));
    page.on("pageerror",e=>events.push(e.message));
    await page.context().route("**/*",r=>{
      const req=r.request(), url=new URL(req.url());
      if(![app,server].includes(url.origin)||req.method()!=="GET"||url.search.includes("SAMPLE_CANARY")){
        events.push(url.pathname);return r.abort();
      }
      return r.continue();
    });
    page.setDefaultTimeout(8000);
    const gallery=app+"/examples/websites?industry=food-drink";
    await page.goto(gallery);
    await page.waitForLoadState("networkidle");
    await page.getByRole("link",{name:"Explore demo: Tomari",exact:true}).tap();
    await page.locator("main > [role=status]").waitFor({state:"detached"});
    const frame=page.frameLocator("iframe");
    await frame.locator('a[href="reserve.html"]:visible').first().tap();
    await frame.locator("#rf").waitFor({state:"attached"});
    await frame.locator("#al").evaluate(e=>e.scrollIntoView());
    for(const selector of ["#al","#name"]){
      const field=frame.locator(selector);
      const value=await field.inputValue();
      assert(await field.evaluate(e=>e.readOnly));
      await field.pressSequentially("SAMPLE_CANARY");
      assert.equal(await field.inputValue(),value);
    }
    const c=page.frames()[1];
    const result=await c.evaluate(async()=>{
      const f=document.querySelector("#rf");
      const blocked=!f.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));
      f.submit();
      const link=document.createElement("a");
      link.download="disabled.txt";link.href="data:text/plain,disabled";link.click();
      const inert=document.querySelectorAll("[data-inert-action]");
      inert.forEach(a=>a.click());
      const denied=await fetch("/blocked-probe").then(()=>false,()=>true);
      return {blocked,denied,inert:inert.length,opaque:self.origin,clipboard:!!navigator.clipboard,share:!!navigator.share};
    });
    assert(result.blocked&&result.denied&&result.inert>=2&&result.opaque==="null"&&!result.clipboard&&!result.share,JSON.stringify(result));
    await page.getByRole("link",{name:/Back to examples/}).tap();
    await page.waitForURL(gallery+"#concept-75");
    await page.waitForLoadState("networkidle");
    await page.goto(app+"/examples/websites?demo=34a");
    await frame.locator("#copyBtn").tap();
    await frame.locator("#sample-notice").waitFor();
    assert(!/npx pullwise|pullwise connect/.test(await frame.locator("body").innerText()));
    assert.deepEqual(events,[]);
    assert(!(await page.context().storageState()).origins.some(o=>o.origin===app));
    console.log(engine.name(),"passed: direct access, locked Tomari fields, contact, download, submit, connect, return, Pullwise and demo storage");
  }finally{await browser.close()}
}
