import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { extractRequirements } from "./ai-provider.js";
import { runInvestigation } from "./agent-tools.js";
const root = process.cwd();
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript" };
const json=(res,status,value)=>{res.writeHead(status,{"content-type":"application/json; charset=utf-8","cache-control":"no-store"});res.end(JSON.stringify(value));};
const publicFiles = new Set(["index.html", "landing.html", "landing.css", "landing.js", "styles.css", "app.js", "engine.js"]);
const defaultAllowedOrigins = ["https://civicfault.onrender.com"];

export function parseOriginAllowlist(value = process.env.CIVICFAULT_ALLOWED_ORIGINS) {
  const origins = value === undefined ? defaultAllowedOrigins : value.split(",").map(origin => origin.trim()).filter(Boolean);
  if (!origins.length) throw new Error("CIVICFAULT_ALLOWED_ORIGINS must contain at least one exact origin.");
  for (const origin of origins) {
    let parsed;
    try { parsed = new URL(origin); } catch { throw new Error("CIVICFAULT_ALLOWED_ORIGINS contains an invalid origin."); }
    if (!(origin && !origin.includes("*") && ["http:", "https:"].includes(parsed.protocol) && parsed.origin === origin && parsed.pathname === "/" && !parsed.search && !parsed.hash && !parsed.username && !parsed.password)) {
      throw new Error("CIVICFAULT_ALLOWED_ORIGINS entries must be exact HTTP(S) origins without paths or credentials.");
    }
  }
  return new Set(origins);
}

const exactAllowedOrigins = parseOriginAllowlist();

export function isAllowedOrigin(origin, allowlist = exactAllowedOrigins) {
  if (typeof origin !== "string") return false;
  try {
    const parsed = new URL(origin);
    if (parsed.origin !== origin || parsed.pathname !== "/" || parsed.search || parsed.hash || parsed.username || parsed.password) return false;
    if (allowlist.has(origin)) return true;
    return parsed.protocol === "http:" && ["localhost", "127.0.0.1"].includes(parsed.hostname);
  } catch {
    return false;
  }
}

export function createRequestLimiter(limit = 10, windowMs = 60_000) {
  let windowStartedAt = 0;
  let requestCount = 0;
  return (now = Date.now()) => {
    if (now < windowStartedAt || now - windowStartedAt >= windowMs) {
      windowStartedAt = now;
      requestCount = 0;
    }
    if (requestCount >= limit) return false;
    requestCount++;
    return true;
  };
}

const allowLiveAiRequest = createRequestLimiter();
export async function handleRequest(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  try {
    if(req.url==="/api/status"&&req.method==="GET")return json(res,200,{mode:process.env.GEMINI_API_KEY?"agentic-ai-configured":"deterministic-demo",provider:process.env.GEMINI_API_KEY?"Gemini":null,model:process.env.GEMINI_MODEL||"gemini-3.8-flash",configuration:process.env.GEMINI_API_KEY?null:"Set GEMINI_API_KEY in the server environment and restart to enable live requirement extraction and Gemini-selected tools."});
    if(["/api/extract","/api/investigate"].includes(req.url)&&req.method==="POST"){
      const origin=req.headers.origin;
      if(!isAllowedOrigin(origin))return json(res,403,{error:"Request origin is not allowed."});
      let raw="";for await(const chunk of req){raw+=chunk;if(raw.length>16000){req.destroy();return;}}
      let body;try{body=JSON.parse(raw);if(!body||typeof body!=="object"||Array.isArray(body))throw new Error();}catch{return json(res,400,{error:"Request body must be valid JSON."});}
      if(process.env.GEMINI_API_KEY&&!allowLiveAiRequest())return json(res,429,{error:"Live AI request limit reached. Try again in a minute."});
      try{const result=req.url==="/api/investigate"?await runInvestigation({text:body.text}):await extractRequirements({text:body.text});return json(res,200,result);}catch(error){return json(res,422,{error:error.message||"Requirement investigation failed."});}
    }
    if(req.method!=="GET"&&req.method!=="HEAD")return json(res,405,{error:"Method not allowed."});
    const path = normalize(decodeURIComponent((req.url || "/").split("?")[0]));
    const relative=path==="/"?"index.html":path.replace(/^\/+/,"");
    if(!publicFiles.has(relative))return json(res,404,{error:"Not found."});
    const file=join(root,relative);
    if(!file.startsWith(root+"/"))return json(res,403,{error:"Path is outside the application root."});
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" }); res.end(req.method==="HEAD"?undefined:body);
  } catch { res.writeHead(404); res.end("Not found"); }
}
if (process.argv[1] && import.meta.url === new URL(process.argv[1], "file:").href) {
  const host = process.env.HOST || (process.env.NODE_ENV === "production" ? "0.0.0.0" : "127.0.0.1");
  createServer(handleRequest).listen(Number(process.env.PORT || 4173), host, () => console.log(`CIVICFAULT ready on http://${host}:${process.env.PORT || 4173}`));
}
