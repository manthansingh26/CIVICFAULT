import test from 'node:test';
import assert from 'node:assert/strict';
import {handleRequest} from './server.mjs';
import {validateExtractionDraft,extractRequirements} from './ai-provider.js';
import {validateWorkflow,workflow} from './engine.js';
const request=async(url,method='GET',payload='')=>{const req={url,method,headers:{},async *[Symbol.asyncIterator](){yield Buffer.from(payload)}};const res={headers:{},setHeader(k,v){this.headers[k]=v},writeHead(status,headers){this.status=status;Object.assign(this.headers,headers)},end(body){this.body=body}};await handleRequest(req,res);return res;};
test('private source and environment files cannot be served',async()=>{for(const path of ['/.env','/.git/config','/server.mjs','/agent-tools.js','/%2eenv','/../.env'])assert.equal((await request(path)).status,404,path);assert.equal((await request('/')).status,200)});
test('null JSON and malformed nodes are rejected without exceptions',async()=>{assert.equal((await request('/api/extract','POST','null')).status,400);assert.equal(validateExtractionDraft({nodes:[null],rules:[],ambiguities:[]}).valid,false);assert.ok(validateWorkflow({...workflow,invariants:{bad:true}}).length)});
test('failed provider request is surfaced without applying any workflow',async(t)=>{t.mock.method(globalThis,'fetch',async()=>({ok:false,status:429}));await assert.rejects(extractRequirements({text:'A fictional student requires identity and enrollment proof.',apiKey:'test-placeholder'}),/HTTP 429/)});
