import {chromium,webkit} from "playwright";
import {readFileSync,writeFileSync} from "node:fs";
import assert from "node:assert/strict";
const origin=process.env.SAMPLE_PRODUCTION==="1"?"https://buildwithkeshav.com":"http://127.0.0.1:4388", assets=origin+"/samples";
const gallery=origin+"/examples/websites";
const items=JSON.parse(readFileSync(new URL("../../src/data/website-concepts.json",import.meta.url)));
const pilots=["75","73","76"];
const ids=process.argv.slice(4);
const order=ids.length?ids:[...pilots,...items.map(i=>i.id).filter(i=>!pilots.includes(i))];
const dir=process.argv[2], engine=process.argv[3]||"chromium";
const browser=await ({chromium,webkit})[engine].launch();
let failures=0;
async function test(id,width){
 const page=await browser.newPage({viewport:{width,height:width===390?844:900},hasTouch:width===390,reducedMotion:"reduce"});
 const log={id,width,errors:[],external:[],actions:[]};
 page.setDefaultTimeout(20000);
 page.on("pageerror",e=>log.errors.push(e.message.slice(0,140)));
 page.on("console",m=>{if(m.type()==="error" && !m.text().includes("WebGL"))log.errors.push(m.text().slice(0,130))});
 page.on("response",r=>{if(r.status()>=400)log.errors.push(r.status()+" "+r.url())});
 page.on("popup",p=>{log.errors.push("popup");p.close()});
 page.on("download",()=>log.errors.push("download"));
 await page.context().route("**/*",route=>{
   const req=route.request(),url=new URL(req.url());
   if(req.method()!=="GET" || url.origin!==origin ||
     (url.pathname.startsWith("/samples/") && ![id,"_fx","_kit","guard.js"].includes(url.pathname.split("/")[2]))) {
     log.external.push(url.origin+url.pathname);return route.abort();
   }
   return route.continue();
 });
 try {
   await page.goto(gallery+"?demo="+id);
   await page.waitForSelector("iframe");
   const frame=page.frameLocator("iframe");
   await frame.locator("body").waitFor({state:"attached"});
   await page.locator("main > [role=status]").waitFor({state:"detached"});
   const child=page.frames()[1];
   assert.equal(child.url(),assets+"/"+id+"/index.html");
   assert.equal(await page.locator("iframe").getAttribute("sandbox"),"allow-scripts");
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const inspect=async()=>child.evaluate(()=>{
     const html=document.documentElement;
     return {overflow:html.scrollWidth-innerWidth,opaque:self.origin,unlocked:document.querySelectorAll("input:not([readonly]):not([disabled]):is([type=email],[type=text],[type=tel],[type=file],[type=search]),textarea:not([readonly])").length,
       externalLinks:document.querySelectorAll('a[href^="tel:"],a[href^="mailto:"],a[href^="http"],a[download]').length,
       broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.src).map(i=>i.src.slice(-55)).slice(0,5),
       controls:[...document.querySelectorAll("a[href],button")].filter(el=>el.offsetWidth&&el.offsetHeight).slice(0,8).map(a=>(a.textContent.trim()||a.ariaLabel||a.id).slice(0,26))};
   });
   await child.evaluate(()=>document.fonts.ready);
   await page.waitForTimeout(300);
   const first=log.first=await inspect();
   assert.equal(first.opaque,"null");
   assert.equal(first.unlocked+first.externalLinks,0);
   assert(first.overflow<=1,"overflow "+first.overflow);
   assert(!first.broken.length,"broken");
   const tab=engine==="webkit"?"Alt+Tab":"Tab";
   await page.keyboard.press(tab);
   assert(await page.locator("main > div > a").evaluate(el=>document.activeElement===el),"return focus");
   await page.keyboard.press(tab);
   await page.keyboard.press(tab);
   log.keyboard=await child.evaluate(()=>document.activeElement?.tagName);
   if(log.keyboard==="BODY")log.errors.push("no keyboard target");
   const activate=async l=>{
     await l.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
     if(width===390)await l.tap();else await l.click();
   };
   if(id==="75"){
     await activate(frame.locator("#prs [data-v=tamago]"));
     await frame.locator("#bl").filter({hasText:"S$30"}).waitFor();
     await activate(frame.locator("#bx"));
     await frame.locator("#bt").filter({hasText:"S$30"}).waitFor();
     await activate(frame.locator("#surp"));
     await frame.locator("#bh").filter({hasText:"8 of 12"}).waitFor();
     log.actions.push("box");
   } else if(id==="73"){
     await frame.locator("#q1").selectOption("Leeds");
     await frame.locator("#q2").selectOption("Norwich");
     await activate(frame.locator("#qo a"));
     await frame.locator("#pd").filter({hasText:"miles"}).waitFor();
     assert.equal(await frame.locator("#fa").inputValue(),"Leeds");
     log.actions.push("mileage");
   } else if(id==="76"){
     const car=frame.locator(".car");
     const before=await car.getAttribute("aria-valuenow");
     await car.press("ArrowLeft");
     assert.notEqual(await car.getAttribute("aria-valuenow"),before);
     await activate(frame.locator("#cs [data-v=blue]"));
     await frame.locator("#cn").filter({hasText:"Gulf blue"}).waitFor();
     log.actions.push("rotation and paint");
   }
   const hit=selector=>activate(frame.locator(selector).first());
   const see=selector=>frame.locator(selector).first().waitFor();
   if(["62","63"].includes(id)){
     await hit("#tour3d");
     const model=frame.frameLocator("#model3d iframe");
     await model.locator("canvas").waitFor();
     await activate(model.locator("#roof"));
     await hit("#model3d button");
   } else if(/^71-0[1236]/.test(id)){
     await hit(".cards a");await hit("#add");await see(".basket");
     assert.equal(await frame.locator("#count").first().innerText(),"1");
   } else if(/^site-(vela-|lumiere-|verre-|linea-|velara-)/.test(id)){
     await hit("[data-add]:visible");await see('a[href="cart.html"]:visible');
     await hit('a[href="cart.html"]:visible');await child.waitForURL("**/cart.html");await see("main");
     await child.waitForFunction(()=>/subtotal|remove/i.test(document.body.innerText));
     assert.match(await frame.locator("body").innerText(),/subtotal|remove/i);
   } else if(!pilots.includes(id)){
     const actions={
       "57a":[".tooth","#issue [data-v=broken]","?#res .btn"],
       "58a":[".sw"],"58b":["#tu"],"58c":["#mt [data-v=clay]"],
       "34b":['#fe [data-v="3"]',"?#fep"],"34a":["[data-b=y]","?[data-b=y].on"],
       "74":["#dk .btn","?#calm"],"64":["table button","?dialog"],"65":["#chat","?dialog summary"],
       "66":[".like:visible","?.like[aria-pressed=true]"],"67":["#review","?dialog"],
       "68":[".row[data-book]","?dialog"],"69":[".toggle","?.toggle[aria-pressed=true]"],
       "70a":["#brief","?dialog"],"70b":["#add","?#steps li"],"70c":["#rotate","#reset"],
       "70d":[".controls button"],"70e":["#next"],"72":["#catalog a",".sizes button","#add","?dialog"],
       "71-04-winter":[".switch"],"71-07-run":["#track button"],"71-08-field":["#track button"],
       "71-09-type":['a[href^="notebook"]',"?#another","#another"],"71-10-valente":["#next",'a[href="gallery.html"]',"?.catalogue"],
     };
     if(actions[id]){
       for(const step of actions[id])if(step.startsWith("?"))await see(step.slice(1));else await hit(step);
     }else{
       if(id.startsWith("site-fx-")){
         await child.evaluate(()=>scrollTo({top:innerHeight,behavior:"instant"}));
         await see(".fx-bar.on");
         if(width===390 && await frame.locator(".burger").first().isVisible())await hit(".burger");
       }
       const link=frame.locator('a:visible[href]:not([href="#"]):not([href^="index.html"]):not([href="#top"]):not([href="#main"]):not([data-inert-action])').first();
       const href=await link.getAttribute("href");
       await activate(link);
       await child.waitForURL(new URL(href,assets+"/"+id+"/index.html").href);
       log.actions.push(href);
     }
   }
   log.actions.push("interaction");
   await child.waitForLoadState("load");
   await page.waitForTimeout(350);
   const after=log.after=await inspect();
   assert.equal(after.unlocked+after.externalLinks,0);
   assert(after.overflow<=1,"interaction overflow "+after.overflow);
   assert(!after.broken.length,"broken after interaction");
   if(pilots.includes(id))await page.screenshot({path:dir+"/"+engine+"-"+id+"-"+width+".png"});
   const back=page.locator("main > div > a");
   await back.press("Enter");
   await page.waitForURL(gallery+"#concept-"+id);
   await page.locator("#concept-"+id).waitFor();
   log.actions.push("return");
 } catch(e){log.errors.push(e.message.slice(0,1100))}
 await page.close();
 if(log.errors.length||log.external.length){failures++;console.log(id,width,log.errors.slice(0,3),log.external.slice(0,2))}
 writeFileSync(dir+"/"+engine+"-"+id+"-"+width+".json",JSON.stringify(log));
}
try{
 for(let i=0;i<order.length;i+=3){
   const batch=order.slice(i,i+3);
   for(const width of [1440,390])await Promise.all(batch.map(id=>test(id,width)));
   console.log(batch.join(","),"checked; cumulative failures:",failures);
 }
}finally{await browser.close()}
if(failures)process.exitCode=1;
