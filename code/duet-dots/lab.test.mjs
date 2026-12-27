import {test} from 'node:test';
import assert from 'node:assert/strict';
import {qualify,handoff,aggregate,inbox,ID,target,witness,asOf} from './lab.mjs';
test('exact measured current -> ready for independent review',()=>{assert.equal(qualify(target,witness,asOf),'READY_FOR_REVIEW');assert.equal(qualify({}, {...witness,target:{}},asOf),'NOT_MEASURED');});
test('changed head -> stale',()=>assert.equal(qualify({...target,head:'d'.repeat(40)},witness,asOf),'STALE'));
test('changed base -> stale',()=>assert.equal(qualify({...target,base:'d'.repeat(40)},witness,asOf),'STALE'));
test('changed test merge -> stale',()=>assert.equal(qualify({...target,merge:'d'.repeat(40)},witness,asOf),'STALE'));
test('summary green without measurement -> not measured',()=>assert.equal(qualify(target,{...witness,measured:false},asOf),'NOT_MEASURED'));
test('expired at boundary -> stale',()=>assert.equal(qualify(target,witness,witness.validUntil),'STALE'));
test('invalid time -> not measured',()=>assert.equal(qualify(target,witness,'invalid'),'NOT_MEASURED'));
test('self review -> hold',()=>assert.equal(qualify(target,{...witness,reviewer:witness.producer},asOf),'HOLD'));
test('failure measured on current target -> blocked',()=>assert.equal(qualify(target,{...witness,result:'FAIL'},asOf),'BLOCKED'));
const event={id:'receipt-1',outcome:ID,writer:'Builder',kind:'DELIVERED',receipt:witness.artifact,limits:'CPU_ONLY'};
test('retry is idempotent',()=>{const first=handoff([],event);assert.equal(first.ack,'ACK');const retry=handoff(first.journal,event);assert.equal(retry.ack,'ALREADY_ACKED');assert.equal(retry.journal.length,1)});
test('same receipt id with changed contents -> conflict',()=>{const first=handoff([],event);assert.equal(handoff(first.journal,{...event,limits:'BROADER'}).ack,'CONFLICT')});
test('unknown writer refused',()=>assert.equal(handoff([], {...event,writer:'Other'}).ack,'REFUSED'));
test('digest not valid -> refused',()=>assert.equal(handoff([], {...event,receipt:'green'}).ack,'REFUSED'));
test('private values not included in aggregate',()=>{const result=aggregate(['READY_FOR_REVIEW','STALE']);assert.deepEqual(Object.keys(result),['authority','counts']);assert.equal(result.authority,'NONE_READ_ONLY');assert.equal(result.counts.STALE,1)});
test('only actual eligible decision enters inbox',()=>{assert.equal(inbox('BLOCKED',true),'TECHNICAL_QUEUE');assert.equal(inbox('READY_FOR_REVIEW',false),'TECHNICAL_QUEUE');assert.equal(inbox('READY_FOR_REVIEW',true),'ASK_HUMAN')});
test('producer and reviewer must be bounded identity strings',()=>{
  for(const bad of [{},[],42,'',' ','x'.repeat(65)]) {
    assert.equal(qualify(target,{...witness,producer:bad},asOf),'HOLD');
    assert.equal(qualify(target,{...witness,reviewer:bad},asOf),'HOLD');
  }
});
test('all timestamps must round-trip canonical UTC seconds',()=>{
  for(const bad of ['2025-02-30T00:00:00Z','2026-01-01T00:00:00+00:00','2026-01-01T00:00:00.000Z','2026-01-01T24:00:00Z']) {
    assert.equal(qualify(target,{...witness,observedAt:bad},asOf),'NOT_MEASURED');
    assert.equal(qualify(target,{...witness,validUntil:bad},asOf),'NOT_MEASURED');
    assert.equal(qualify(target,witness,bad),'NOT_MEASURED');
  }
});
test('non-string or oversized receipt IDs and limits are refused before ACK',()=>{
  for(const bad of [{},[],42,'',' ','x'.repeat(65)]) {
    const first=handoff([], {...event,id:bad});
    assert.equal(first.ack,'REFUSED');
    assert.equal(handoff(first.journal,{...event,id:bad}).ack,'REFUSED');
    assert.equal(first.journal.length,0);
    assert.equal(handoff([], {...event,limits:bad}).ack,'REFUSED');
  }
});
