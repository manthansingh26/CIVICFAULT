import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { extractRequirements } from "./ai-provider.js";
import { runInvestigation } from "./agent-tools.js";
const root = process.cwd();
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript" };
const json=(res,status,value)=>{res.writeHead(status,{"content-type":"application/json; charset=utf-8","cache-control":"no-store"});res.end(JSON.stringify(value));};
const publicFiles = new Set(["index.html", "landing.html", "landing.css", "landing.js", "styles.css", "app.js", "engine.js"]);
export async function handleRequest(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  try {
    if(req.url==="/api/status"&&req.method==="GET")return json(res,200,{mode:process.env.GEMINI_API_KEY?"agentic-ai-configured":"deterministic-demo",provider:process.env.GEMINI_API_KEY?"Gemini":null,model:process.env.GEMINI_MODEL||"gemini-3.8-flash",configuration:process.env.GEMINI_API_KEY?null:"Set GEMINI_API_KEY in the server environment and restart to enable live requirement extraction and Gemini-selected tools."});
    if(["/api/extract","/api/investigate"].includes(req.url)&&req.method==="POST"){
      const origin=req.headers.origin;
      if(origin&&!/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))return json(res,403,{error:"Cross-origin request rejected."});
      let raw="";for await(const chunk of req){raw+=chunk;if(raw.length>16000){req.destroy();return;}}
      let body;try{body=JSON.parse(raw);if(!body||typeof body!=="object"||Array.isArray(body))throw new Error();}catch{return json(res,400,{error:"Request body must be valid JSON."});}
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
