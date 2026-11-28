import test from "node:test";
import assert from "node:assert/strict";
import { workflow, normalProfile, blockedProfile, simulate, regression, validateWorkflow, findMinimalFailure, validateInvariantPreservation, resilienceFingerprint } from "./engine.js";
import { validateExtractionDraft } from "./ai-provider.js";
import { runInvestigation } from "./agent-tools.js";

test("normal fictional profile reaches completion", () => assert.equal(simulate(workflow, normalProfile).complete, true));
test("combined authentication failures block baseline completion", () => assert.equal(simulate(workflow, blockedProfile).complete, false));
test("independent assisted route restores access without removing enrollment invariant", () => {
  const aided={...blockedProfile,reviewer:true,physicalId:true};
  assert.equal(simulate(workflow, aided, { recovery: true }).complete, true);
  assert.equal(simulate(workflow, {...aided,enrolment:false}, { recovery: true }).complete, false);
  assert.equal(simulate(workflow, blockedProfile, { recovery: true }).complete, false);
});
test("fixed-point solver does not unlock a dependency cycle without an entry", () => {
  const cycle = { nodes: [{ id: "start", label:"Start", kind: "start" }, { id: "a", label:"A" }, { id: "b", label:"B" }, { id: "done", label:"Done", kind: "complete" }], rules: [{ to: "a", all: ["b"] }, { to: "b", all: ["a"] }, { to: "done", all: ["a"] }] };
  const result=simulate(cycle, {}); assert.equal(result.status,"blocked"); assert.equal(result.complete, false);
});
test("fixed-point solver resolves a cycle when an independent entry unlocks it", () => {
  const cycle={nodes:[{id:"start",label:"Start",kind:"start"},{id:"entry",label:"Entry"},{id:"a",label:"A"},{id:"b",label:"B"},{id:"done",label:"Done",kind:"complete"}],rules:[{to:"entry",all:["mobile"]},{to:"a",all:["entry"]},{to:"b",all:["a"]},{to:"a",all:["b"]},{to:"done",all:["b"]}]};
  assert.equal(simulate(cycle,{mobile:true}).complete,true);
});
test("AND requires all facts while OR accepts one complete group",()=>{
 const model={nodes:[{id:"start",label:"Start",kind:"start"},{id:"done",label:"Done",kind:"complete"}],rules:[{to:"done",all:["mobile"],any:[["network","reviewer"],["physicalId"]]}]};
 assert.equal(simulate(model,{mobile:true,network:true,reviewer:false,physicalId:false}).complete,false);
 assert.equal(simulate(model,{mobile:true,network:true,reviewer:true,physicalId:false}).complete,true);
 assert.equal(simulate(model,{mobile:false,network:true,reviewer:true,physicalId:true}).complete,false);
});
test("workflow validation catches duplicate node identifiers", () => assert.ok(validateWorkflow({ ...workflow, nodes: [...workflow.nodes, workflow.nodes[0]] }).some(e => e.includes("unique"))));
test("regression is reproducible and preserves mandatory enrollment", () => {
  const a = regression(), b = regression();
  assert.deepEqual(a, b);
  assert.equal(a.total, 32);
  assert.equal(a.invariantViolations, 0);
});
test("minimal failure analysis finds an exact smallest reproducing fault set", () => {
  const result = findMinimalFailure(workflow, blockedProfile);
  assert.equal(result.found, true);
  assert.equal(result.exact, true);
  assert.ok(result.conditions.length > 0);
  assert.equal(simulate(workflow, { ...normalProfile, ...Object.fromEntries(result.conditions.map(k => [k, false])) }).complete, false);
});
test("AI extraction drafts reject unknown prerequisites and keep valid drafts unapproved", () => {
  const valid = validateExtractionDraft({ nodes:[{id:"begin",label:"Begin",kind:"start"},{id:"done",label:"Done",kind:"complete"}], rules:[{to:"done",all:["begin"]}], ambiguities:[] });
  assert.equal(valid.valid,true);
  const invalid = validateExtractionDraft({ nodes:[{id:"begin",label:"Begin",kind:"start"}], rules:[{to:"begin",all:["secret"]}], ambiguities:[] });
  assert.equal(invalid.valid,false);
});
test("candidate workflow cannot omit or bypass a mandatory invariant", () => {
  const bypass = { ...workflow, nodes: workflow.nodes.filter(n => n.id !== "enrolment"), rules: workflow.rules.filter(r => r.to !== "enrolment").map(r => r.to === "submit" ? { ...r, all: ["identity"] } : r) };
  assert.ok(validateWorkflow(bypass).some(error => error.includes("invariant")));
  assert.ok(validateInvariantPreservation(workflow, bypass).length > 0);
  assert.deepEqual(validateInvariantPreservation(workflow, structuredClone(workflow)), []);
});
test("candidate invariant gate catches a bypass through an alternative completion rule",()=>{
 const bypass={...structuredClone(workflow),rules:[...workflow.rules,{to:"submit",any:[["identity"],["start"]]}]};
 assert.ok(validateWorkflow(bypass).some(error=>error.includes("every completing scenario")));
});
test("resilience fingerprint is derived from the exhaustive scenarios",()=>{
 const f=resilienceFingerprint();assert.equal(f.scenarioCount,32);assert.equal(f.baselineReachable,regression().baseReachable);assert.equal(f.candidateReachable,regression().candidateReachable);assert.equal(f.invariantViolations,0);assert.equal(f.heatmap.length,32);
});
test("deterministic investigation reports actual local tool outputs without claiming a model call",async()=>{
 const result=await runInvestigation({text:"Fictional grant applicants need enrollment proof and identity verification.",apiKey:""});
 assert.equal(result.mode,"deterministic-demo");assert.equal(result.draft,null);assert.ok(result.timeline.some(event=>event.tool==="run_regression"&&event.result.total===32));assert.ok(result.timeline.some(event=>event.tool==="extract_requirements"&&event.status==="skipped"));assert.equal(result.report.regression.invariantViolations,0);
});
