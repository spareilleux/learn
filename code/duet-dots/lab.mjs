import {createHash} from 'node:crypto';

// Pure pedagogical reducer: no file, network, model or execution authority.
const sha256 = value => createHash('sha256').update(value).digest('hex');
const hash = value => typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);
const revision = value => typeof value === 'string' && /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(value);
const validTarget = t => t && t.outcome === ID && revision(t.head) && revision(t.base) && revision(t.merge);
const same = (a, b) => validTarget(a) && validTarget(b) && a.outcome === b.outcome && a.head === b.head && a.base === b.base && a.merge === b.merge;
const token = value => typeof value === 'string' && value.length <= 64 &&
  /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(value) && value === value.trim();
const time = value => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(value)) return NaN;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) && new Date(parsed).toISOString() === value.slice(0,-1)+'.000Z' ? parsed : NaN;
};
export const ID = 'outcome-1';
export const target = Object.freeze({outcome:ID,head:'a'.repeat(40),base:'b'.repeat(40),merge:'c'.repeat(40)});
export const witness = Object.freeze({target, producer:'Builder', reviewer:'Reviewer', observedAt:'2026-01-01T00:00:00Z', validUntil:'2026-01-01T00:05:00Z', artifact:sha256('synthetic artifact'), measured:true, result:'PASS'});
export const asOf = '2026-01-01T00:01:00Z';

export function qualify(target, evidence, asOf) {
  if (!validTarget(target) || !evidence || evidence.measured !== true) return 'NOT_MEASURED';
  if (!same(target, evidence.target)) return 'STALE';
  const now = time(asOf), observed = time(evidence.observedAt), until = time(evidence.validUntil);
  if (!Number.isFinite(now) || !Number.isFinite(observed) || !Number.isFinite(until) || now < observed || until <= observed) return 'NOT_MEASURED';
  if (until <= now) return 'STALE';
  if (!token(evidence.producer) || !token(evidence.reviewer) || evidence.producer === evidence.reviewer || !hash(evidence.artifact)) return 'HOLD';
  if (evidence.result === 'FAIL') return 'BLOCKED';
  if (evidence.result !== 'PASS') return 'NOT_MEASURED';
  return 'READY_FOR_REVIEW'; // never an authorization to deploy
}

export function handoff(journal, event) {
  if (!event || event.outcome !== ID || event.writer !== 'Builder' || !token(event.id) || !hash(event.receipt) ||
      !['DELIVERED','BLOCKED'].includes(event.kind) || !token(event.limits)) return {journal,ack:'REFUSED'};
  // A stable tuple avoids object property order and excludes private prose.
  const fingerprint = sha256(JSON.stringify([event.outcome,event.writer,event.kind,event.receipt,event.limits]));
  const before = journal.find(row => row.id === event.id);
  if (before) return {journal,ack:before.fingerprint === fingerprint ? 'ALREADY_ACKED' : 'CONFLICT'};
  return {journal:[...journal,{id:event.id,fingerprint}],ack:'ACK'};
}

// Public projection exports only counts, never raw messages, paths or names.
export function aggregate(states) {
  const counts = {READY_FOR_REVIEW:0,STALE:0,NOT_MEASURED:0,HOLD:0,BLOCKED:0};
  for (const state of states) {
    if (!Object.hasOwn(counts,state)) throw new Error('Unknown state');
    counts[state]++;
  }
  return {authority:'NONE_READ_ONLY',counts};
}
export function inbox(technicalState, approvalNeeded) {
  return technicalState === 'READY_FOR_REVIEW' && approvalNeeded === true ? 'ASK_HUMAN' : 'TECHNICAL_QUEUE';
}
