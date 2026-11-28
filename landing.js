import { regression } from './engine.js';
const result=regression();
document.querySelector('#landing-total').textContent=result.total;
document.querySelector('#landing-base').textContent=`${result.baseReachable} / ${result.total}`;
document.querySelector('#landing-new').textContent=`+${result.newlyReachable}`;
document.querySelector('#landing-invariants').textContent=result.invariantViolations;
