import { createHash } from "node:crypto";
import documents from "@/data/sample-documents.json";
const pages: Record<string,string> = documents;
export async function GET(request: Request, context: { params: Promise<{site:string;file:string}> }) {
  const {site,file} = await context.params;
  const key = "/" + site + "/" + file;
  const origin = request.headers.get("host") === "127.0.0.1:4388"
    ? "http://127.0.0.1:4388" : "https://buildwithkeshav.com";
  if (!Object.hasOwn(pages,key) || request.headers.get("sec-fetch-dest") !== "iframe" ||
      request.headers.get("host") !== new URL(origin).host) {
    return new Response(null,{status:404,headers:{"Cache-Control":"no-store"}});
  }
  const base = origin + "/samples/";
  const tour = /^(62|63)$/.test(site);
  const model = tour && file === "house.html";
  const html = pages[key];
  const hashes = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(m=>m[1].replace(/\r\n?/g,"\n")).filter(Boolean)
    .map(code=>"'sha256-"+createHash("sha256").update(code).digest("base64")+"'");
  const rules = ["sandbox allow-scripts","default-src 'none'","base-uri 'none'","form-action 'none'",
    "connect-src 'none'","object-src 'none'","img-src "+base+" data: blob:",
    "script-src "+base+" "+hashes.join(" "),"style-src "+base+" 'unsafe-inline'",
    "frame-src "+(tour && file==="index.html"?base+site+"/house.html":"'none'")];
  if (!model) rules.push("frame-ancestors "+origin);
  return new Response(html,{headers:{
    "Content-Type":"text/html; charset=utf-8","Content-Security-Policy":rules.join("; "),
    "X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex, nofollow",
    "Cache-Control":"no-store","Referrer-Policy":"no-referrer",
    "Permissions-Policy":"camera=(), microphone=(), geolocation=(), payment=(), clipboard-read=(), clipboard-write=()"
  }});
}
