export let workflow = {
  id: "student-grant-v1",
  name: "Student grant application",
  nodes: [
    { id: "start", label: "Application started", kind: "start" },
    { id: "mobile", label: "Verify registered mobile", condition: "mobile", required: true },
    { id: "otp", label: "Receive one-time code", condition: "network", required: true },
    { id: "identity", label: "Confirm identity", alternatives: [["mobile", "otp"], ["reviewer", "physicalId"]], required: true },
    { id: "enrolment", label: "Enrollment proof", condition: "enrolment", required: true },
    { id: "submit", label: "Grant application complete", kind: "complete", required: true }
  ],
  rules: [
    { to: "mobile", all: ["mobile"] }, { to: "otp", all: ["network", "mobile"] },
    { to: "identity", any: [["mobile", "otp"]] },
    { to: "enrolment", all: ["enrolment"] }, { to: "submit", all: ["identity", "enrolment"] }
  ],
  invariants: ["identity", "enrolment"]
};

export function replaceWorkflow(next) {
  const errors=validateWorkflow(next);
  if(errors.length)return {ok:false,errors};
  workflow=structuredClone(next);
  return {ok:true,workflow};
}

export const normalProfile = { mobile: true, network: true, physicalId: true, reviewer: true, enrolment: true };
export const blockedProfile = { mobile: false, network: true, physicalId: false, reviewer: false, enrolment: true };

export function validateWorkflow(model) {
  if (!model || !Array.isArray(model.nodes) || !Array.isArray(model.rules)) return ["Workflow must include nodes and rules."];
  if (model.nodes.length > 100 || model.rules.length > 200) return ["Workflow exceeds the limit of 100 nodes or 200 rules."];
  if (model.nodes.some(n => !n || typeof n !== "object" || Array.isArray(n))) return ["Workflow nodes must be objects."];
  const ids = new Set((model.nodes || []).map(n => n.id));
  const errors = [];
  if (model.nodes.some(n => !n || typeof n.id !== "string" || !/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(n.id) || typeof n.label !== "string" || n.label.length > 160)) errors.push("Each node needs a valid identifier and a label under 160 characters.");
  if (model.nodes.some(n => n.kind !== undefined && !["start","step","complete"].includes(n.kind))) errors.push("Node kind must be start, step or complete.");
  if (model.invariants !== undefined && (!Array.isArray(model.invariants) || model.invariants.some(id => typeof id !== "string"))) errors.push("Mandatory invariants must be a list of node identifiers.");
  if (ids.size !== model.nodes.length) errors.push("Node identifiers must be unique.");
  for (const rule of model.rules) {
    if (!rule || typeof rule !== "object" || Array.isArray(rule) || !Array.isArray(rule.all || []) || !Array.isArray(rule.any || []) || (rule.any || []).some(group => !Array.isArray(group) || group.some(id=>typeof id!=="string")) || (rule.all || []).some(id=>typeof id!=="string")) { errors.push("Rules need valid all/any prerequisite arrays of identifiers."); continue; }
    if (typeof rule.to!=="string"||!ids.has(rule.to)) errors.push(`Rule target “${String(rule.to)}” does not exist.`);
    for (const id of [...(rule.all || []), ...(rule.any || []).flat()]) if (!ids.has(id) && !(id in normalProfile)) errors.push(`Prerequisite “${id}” is not defined.`);
  }
  const startCount = model.nodes.filter(n => n.kind === "start").length;
  const completeCount = model.nodes.filter(n => n.kind === "complete").length;
  if (startCount !== 1 || completeCount < 1) errors.push("Workflow needs one start and at least one completion node.");
  for (const id of Array.isArray(model.invariants) ? model.invariants : []) if (!ids.has(id)) errors.push(`Mandatory invariant “${id}” must remain in the workflow.`);
  if (!errors.length) errors.push(...validateInvariantPreservation(model, model));
  return [...new Set(errors)];
}

export function validateInvariantPreservation(current, candidate) {
  const required = current.invariants || [];
  const ids = new Set(candidate.nodes.map(node => node.id));
  const missing = required.filter(id => !ids.has(id));
  if (missing.length) return missing.map(id => `Mandatory invariant “${id}” must remain in the workflow.`);
  const violations = new Set();
  for (const scenario of scenarios()) {
    const result = simulateCore(candidate, scenario.profile);
    if (result.complete) for (const id of required) if (!result.reachable.includes(id)) violations.add(id);
  }
  return [...violations].map(id => `Mandatory invariant “${id}” must be reached in every completing scenario.`);
}

export function simulate(model, profile, { recovery = false } = {}) {
  const errors = validateWorkflow(model);
  if (errors.length) return { status: "invalid", errors, reachable: [], blocked: [], missing: {}, complete: false, trace: [] };
  return simulateCore(model, profile, { recovery });
}

function simulateCore(model, profile, { recovery = false } = {}) {
  const state = { ...(profile||{}) };
  const rules=recovery?model.rules.map(rule=>rule.to==="identity"?{...rule,any:[...(rule.any||[]),["reviewer","physicalId"]]}:rule):model.rules;
  const reached = new Set(model.nodes.filter(n => n.kind === "start").map(n => n.id));
  let changed = true;
  while (changed) {
    changed = false;
    for (const rule of rules) {
      if (reached.has(rule.to)) continue;
      const allOk = (rule.all || []).every(id => reached.has(id) || state[id] === true);
      const anyOk = !(rule.any?.length) || rule.any.some(group => group.every(id => reached.has(id) || state[id] === true));
      if (allOk && anyOk) { reached.add(rule.to); changed = true; }
    }
  }
  const missing = {};
  for (const rule of rules) if (!reached.has(rule.to)) {
    const unmetAll = (rule.all || []).filter(id => !reached.has(id) && state[id] !== true);
    const alternatives = (rule.any || []).map(group => group.filter(id => !reached.has(id) && state[id] !== true));
    missing[rule.to] = [...unmetAll, ...(alternatives.length && alternatives.every(x => x.length) ? alternatives.flat() : [])];
  }
  const complete = model.nodes.filter(n => n.kind === "complete").some(n => reached.has(n.id));
  return { status: complete ? "reachable" : "blocked", complete, reachable: [...reached], blocked: model.nodes.filter(n => !reached.has(n.id)).map(n => n.id), missing, errors: [], trace: [...reached] };
}

export function findMinimalFailure(model, profile, { recovery = false, maxConditions = 10 } = {}) {
  const unavailable = Object.keys(normalProfile).filter(key => normalProfile[key] && profile[key] !== true);
  if (simulate(model, profile, { recovery }).complete) return { found: false, exact: true, conditions: [], reason: "This scenario reaches completion." };
  if (unavailable.length > maxConditions) return { found: true, exact: false, conditions: unavailable, reason: `More than ${maxConditions} conditions; showing the active fault set without claiming minimality.` };
  for (let size = 1; size <= unavailable.length; size++) {
    for (let mask = 1; mask < (1 << unavailable.length); mask++) {
      const selected = unavailable.filter((_, i) => mask & (1 << i));
      if (selected.length !== size) continue;
      const counterfactual = { ...normalProfile, ...Object.fromEntries(selected.map(key => [key, false])) };
      if (!simulate(model, counterfactual, { recovery }).complete) return { found: true, exact: true, conditions: selected, reason: "Smallest unavailable-condition subset that blocks completion under this model." };
    }
  }
  return { found: true, exact: false, conditions: unavailable, reason: "No smaller condition set reproduced the failure with unrelated conditions restored." };
}

export function scenarios() {
  const cases = [];
  for (let bits = 0; bits < 32; bits++) {
    const keys = Object.keys(normalProfile);
    const profile = Object.fromEntries(keys.map((key, i) => [key, Boolean(bits & (1 << i))]));
    cases.push({ id: `S-${String(bits + 1).padStart(3, "0")}`, profile });
  }
  return cases;
}

export function regression(model = workflow) {
  const all = scenarios();
  const baseline = all.map(s => simulate(model, s.profile));
  const candidate = all.map(s => simulate(model, s.profile, { recovery: true }));
  const baseReachable = baseline.filter(r => r.complete).length;
  const candidateReachable = candidate.filter(r => r.complete).length;
  const newlyReachable = candidate.filter((r, i) => r.complete && !baseline[i].complete).length;
  const invariantViolations = candidate.filter((r, i) => r.complete && (model.invariants || []).some(id => !r.reachable.includes(id))).length;
  return { total: all.length, baseReachable, candidateReachable, newlyReachable, newlyBlocked: baseline.filter((r, i) => r.complete && !candidate[i].complete).length, invariantViolations };
}

export function resilienceFingerprint(model = workflow) {
  const cases = scenarios().map(scenario => {
    const baseline = simulate(model, scenario.profile);
    const candidate = simulate(model, scenario.profile, { recovery: true });
    return { ...scenario, baseline: baseline.complete, candidate: candidate.complete, newlyReachable: candidate.complete && !baseline.complete, invariantSafe: !candidate.complete || (model.invariants || []).every(id => candidate.reachable.includes(id)) };
  });
  const conditions = Object.keys(normalProfile);
  const individual = conditions.map(condition => {
    const unavailable = cases.filter(item => !item.profile[condition]);
    const available = cases.filter(item => item.profile[condition]);
    const rate = group => group.length ? group.filter(item => item.baseline).length / group.length : 0;
    return { condition, unavailableProfiles: unavailable.length, completionWhenUnavailable: rate(unavailable), completionWhenAvailable: rate(available), completionGap: rate(available) - rate(unavailable) };
  }).sort((a,b) => b.completionGap-a.completionGap);
  const combinations = [];
  for (let i=0;i<conditions.length;i++) for(let j=i+1;j<conditions.length;j++) {
    const pair=[conditions[i],conditions[j]], group=cases.filter(item=>pair.every(key=>!item.profile[key]));
    combinations.push({ conditions:pair, profiles:group.length, blocked:group.filter(item=>!item.baseline).length, blockedRate:group.length?group.filter(item=>!item.baseline).length/group.length:0 });
  }
  combinations.sort((a,b)=>b.blocked-a.blocked||b.blockedRate-a.blockedRate);
  const independentRecoveryCases=cases.filter(item=>item.newlyReachable&&!item.profile.mobile&&item.profile.reviewer&&item.profile.physicalId).map(item=>item.id);
  const minimalBlockingExamples=cases.filter(item=>!item.baseline).slice(0,5).map(item=>({scenario_id:item.id,...findMinimalFailure(model,item.profile)}));
  return { scenarioCount:cases.length, baselineReachable:cases.filter(item=>item.baseline).length, candidateReachable:cases.filter(item=>item.candidate).length, newlyReachable:cases.filter(item=>item.newlyReachable).length, independentRecoveryCases, remainingInaccessible:cases.filter(item=>!item.candidate).length, invariantViolations:cases.filter(item=>!item.invariantSafe).length, individual, combinations, minimalBlockingExamples, heatmap:cases.map(({id,profile,baseline,candidate,newlyReachable})=>({id,profile,baseline,candidate,newlyReachable})) };
}
