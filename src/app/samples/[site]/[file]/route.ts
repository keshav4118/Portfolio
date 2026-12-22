import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import documents from "@/data/sample-documents.json";
const pages: Record<string,string> = documents;

// Keep the exported documents intact. Only use fixed, public asset paths.
async function prepare(key: string, source: string) {
  if (key === "/64/index.html") {
    return source.replace(/<img (?=[^>]*src="assets\/(?:training-|trainers-|athlete-))/g,
      '<img loading="lazy" decoding="async" ');
  }
  const winter = key.startsWith("/71-04-winter/");
  const run = key.startsWith("/71-07-run/");
  if (winter || run) {
    const css = winter
      ? await readFile(path.join(process.cwd(), "public/samples/71-04-winter/site.css"), "utf8")
      : await readFile(path.join(process.cwd(), "public/samples/71-07-run/site.css"), "utf8");
    source = source.replace('<link rel="stylesheet" href="site.css">', () => "<style>" + css + "</style>");
  }
  if (winter || run || key === "/70d/index.html") {
    // Download in parallel; guard.js still controls activation and ordering.
    const files = winter || run ? ["site.js"] : ["assets/three.js", "scene.js"];
    const hints = files.map(file => `<link rel="preload" as="script" href="${file}">`).join("");
    const hero = (winter || run) && key.endsWith("/index.html")
      ? '<link rel="preload" as="image" href="assets/hero.jpg">' : "";
    return source.replace('<script src="/samples/guard.js">', hints + hero + '$&');
  }
  return source;
}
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
  const html = await prepare(key, pages[key]);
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
