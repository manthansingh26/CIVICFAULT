# Deterministic benchmark

## Method

The bundled generator enumerates every combination of five boolean conditions (`mobile`, `network`, `physicalId`, `reviewer`, `enrolment`), producing 32 synthetic profiles. The engine evaluates each profile against the baseline workflow and the candidate workflow with an independent reviewer-plus-physical-ID OR path. It checks every declared mandatory invariant remains reachable in each completed candidate run. In the bundled workflow, identity and enrollment proof are mandatory.

Run `npm test` for targeted unit coverage and `node --input-type=module -e "import {regression} from './engine.js'; console.log(regression())"` to print current exhaustive results.

## Interpretation

For the bundled rules, the current exhaustive output is 4/32 baseline completions and 7/32 candidate completions, with 3 newly reachable cases, 0 newly blocked cases, and 0 mandatory-invariant violations. These values are derived from the engine and should be regenerated after any model change.

Results are model-check agreement for this small, fictional rule set. They are not AI accuracy, policy validation, service availability, or evidence of citizen impact. Timing depends on the local machine and is not published as a performance claim. The subset minimizer is exact up to ten failed conditions; above that it returns an explicitly approximate active fault set.
