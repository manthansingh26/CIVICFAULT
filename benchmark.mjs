import { performance } from "node:perf_hooks";
import { writeFile } from "node:fs/promises";
import { regression, resilienceFingerprint, workflow } from "./engine.js";

const start=performance.now();
const results=regression(workflow);
const fingerprint=resilienceFingerprint(workflow);
const elapsedMs=Number((performance.now()-start).toFixed(3));
const report={workflow:workflow.id,method:"exhaustive deterministic enumeration of five boolean conditions",duration_ms:elapsedMs,...results,fingerprint:{most_disruptive_individual:fingerprint.individual.slice(0,2),most_disruptive_pair:fingerprint.combinations[0]||null,remaining_inaccessible:fingerprint.remainingInaccessible}};
const json=JSON.stringify(report,null,2);
await writeFile(new URL("./submission-assets/benchmark-results.json",import.meta.url),`${json}\n`);
process.stdout.write(`${json}\n`);
