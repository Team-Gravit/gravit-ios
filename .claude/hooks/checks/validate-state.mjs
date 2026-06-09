#!/usr/bin/env node
// build-state.json 무결성: IN_PROGRESS ≤ 1, id 유일, status enum. 실패 시 exit 1 + 사유.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)); // .claude/hooks/checks
const statePath = join(here, '..', '..', 'build-state.json');
const ENUM = new Set(['TODO', 'IN_PROGRESS', 'COMPLETED', 'SKIPPED', 'manual-review']);

let s;
try { s = JSON.parse(readFileSync(statePath, 'utf8')); }
catch (e) { console.log('build-state.json 파싱 실패: ' + e.message); process.exit(1); }

const list = Array.isArray(s.checklist) ? s.checklist : null;
if (!list) { console.log('checklist 배열 없음'); process.exit(1); }

const errors = [];
const inprog = list.filter(c => c.status === 'IN_PROGRESS');
if (inprog.length > 1) errors.push(`IN_PROGRESS ${inprog.length}개 (≤1 위반): ${inprog.map(c => c.id).join(', ')}`);

const ids = list.map(c => c.id);
const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
if (dup.length) errors.push('중복 id: ' + [...new Set(dup)].join(', '));

for (const c of list) if (!ENUM.has(c.status)) errors.push(`잘못된 status '${c.status}' (id=${c.id})`);

if (errors.length) { console.log(errors.join(' / ')); process.exit(1); }
process.exit(0);
