import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const [dir,...ids]=process.argv.slice(2);
const origin=process.env.SAMPLE_PRODUCTION==="1"?"https://buildwithkeshav.com":"http://127.0.0.1:4388";
const items=JSON.parse(readFileSync(new URL("../../src/data/website-concepts.json",import.meta.url)))
  .filter(x=>!ids.length||ids.includes(x.id));
mkdirSync(dir,{recursive:true});
const browser=await chromium.launch(process.env.SOFTWARE ? {}:{channel:"chrome"});
async function test({id,name},width){
  const mobile=width===390;
  const page=await browser.newPage({viewport:{width,height:mobile?844:900},hasTouch:mobile,isMobile:mobile});
  page.setDefaultTimeout(15000);
  const entry=process.env.WWW && process.env.SAMPLE_PRODUCTION==="1"?"https://www.buildwithkeshav.com":origin;
  const row={id,name,width,origin,entry,errors:[],assets:{}};
  if(process.env.MODELS)await page.addInitScript(()=>{
    window.draws=0;
    for(const method of ["drawArrays","drawElements","drawArraysInstanced","drawElementsInstanced"]){
      const proto=WebGL2RenderingContext.prototype, draw=proto[method];
      proto[method]=function(...args){window.draws++;return draw.apply(this,args);};
    }
  });
  page.on("pageerror",e=>row.errors.push(e.message));
  page.on("requestfailed",r=>row.errors.push(new URL(r.url()).pathname+" "+r.failure()?.errorText));
  page.on("response",r=>{
    const path=new URL(r.url()).pathname;
    if(r.status()>=400)row.errors.push(r.status()+" "+path);
    if(path.startsWith("/samples/"))row.assets[path]=Number(r.headers()["content-length"]||0);
  });
  await page.route("**/*",route=>route.request().method()==="GET"&&[entry,origin].includes(new URL(route.request().url()).origin)?route.continue():route.abort());
  const start=performance.now();
  try{
    const url="/examples/websites?demo="+id;
    await page.goto(entry+url,{waitUntil:"domcontentloaded"});
    if(page.url()!==origin+url)throw Error("unexpected destination: "+page.url());
    const frame=page.frameLocator("iframe");
    await frame.locator("body").waitFor({state:"attached"});
    await page.locator("main > [role=status]").waitFor({state:"detached"});
    row.ready=Math.round(performance.now()-start);
    let f=page.frames().find(f=>f.url()===origin+"/samples/"+id+"/index.html");
    if(id==="62"||id==="63"){
      await frame.locator("#tour3d").click();
      await frame.frameLocator("#model3d iframe").locator("canvas").first().waitFor();
      row.model=Math.round(performance.now()-start)-row.ready;
      f=f.childFrames().find(f=>f.url().includes("/samples/"));
      if(process.env.MODELS){
        const roof=f.locator("#roof");
        const label=await roof.innerText(), count=await f.evaluate(()=>window.draws);
        if(mobile)await roof.tap();else await roof.click();
        row.roof=label!==await roof.innerText()&&await f.evaluate(()=>window.draws)>count;
        if(!row.roof)row.errors.push("roof did not redraw");
      }
    }
    if(process.env.MODELS)await f.locator("canvas").first().scrollIntoViewIfNeeded();
    Object.assign(row,await f.evaluate(async()=>{
      const gaps=[];
      let draws=window.draws, active=0;
      await new Promise(resolve=>{
        let first,last;
        function tick(t){
          if(window.draws>draws)active++;
          draws=window.draws;
          first??=t;
          if(last)gaps.push(t-last);
          last=t;
          if(t-first<1200)requestAnimationFrame(tick);else resolve();
        }
        requestAnimationFrame(tick);
      });
      gaps.sort((a,b)=>a-b);
      const overflow=()=>document.documentElement.scrollWidth-innerWidth;
      const before=overflow();
      scrollBy(0,innerHeight*.8);
      await new Promise(r=>setTimeout(r,300));
      return {active:draws===undefined?undefined:active,overflow:Math.max(before,overflow()),viewport:innerWidth,scroll:scrollY,
        broken:[...document.images].filter(i=>i.currentSrc&&i.complete&&!i.naturalWidth).map(i=>i.currentSrc),
        canvases:document.querySelectorAll("canvas").length,frames:gaps.length,
        p95:Math.round(gaps[Math.ceil(gaps.length*.95)-1]),max:Math.round(gaps.at(-1))};
    }));
    row.outerOverflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  }catch(e){row.error=e.message.slice(0,180);}
  writeFileSync(dir+"/"+id+"-"+width+".json",JSON.stringify(row));
  console.log(id,width,row.ready,row.p95,row.overflow,row.errors.length,row.error||"");
  await page.close();
}
try{
  for(let i=0;i<items.length;i+=3)
    for(const width of [1440,390])await Promise.all(items.slice(i,i+3).map(x=>test(x,width)));
}finally{await browser.close();}
