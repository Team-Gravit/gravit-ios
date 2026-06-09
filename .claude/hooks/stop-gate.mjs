#!/usr/bin/env node
// Stop: 완료 선언 전 fast 게이트 강제. green→허용. red→차단(exit 2) 자가수정 유도.
// 자가수정 3회 초과(또는 manual_review)면 데드락 방지로 허용(exit 0).
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)); // .claude/hooks
const root = process.cwd();

// 스캐폴드 이전(project.yml/.xcodeproj 없음)에는 게이트 대상 없음 → 통과.
const scaffolded = existsSync(join(root, 'project.yml')) ||
  spawnSync('bash', ['-lc', 'ls -d *.xcodeproj 2>/dev/null'], { encoding: 'utf8' }).status === 0;
if (!scaffolded) process.exit(0);

const g = spawnSync('bash', [join(here, 'checks', 'gate-runner.sh')], { encoding: 'utf8' });
if (g.status === 0) process.exit(0); // green

// red: 에스컬레이션 판단
const statePath = join(here, '..', 'build-state.json');
let escalated = false;
if (existsSync(statePath)) {
  try {
    const s = JSON.parse(readFileSync(statePath, 'utf8'));
    const inprog = (s.checklist || []).find(c => c.status === 'IN_PROGRESS');
    const retries = inprog ? (s.retry?.[inprog.id] || 0) : 0;
    const flagged = inprog && (s.manual_review || []).some(m => (m.id || m) === inprog.id);
    escalated = retries >= 3 || flagged;
  } catch { /* 손상 시 보수적으로 차단 */ }
}
if (escalated) {
  process.stderr.write('게이트 red 이나 자가수정 한도 초과(또는 manual-review) — 사람 검수 위해 정지 허용.\n' + (g.stdout || ''));
  process.exit(0);
}
process.stderr.write('게이트 red — 완료 선언 차단. 사유:\n' + (g.stdout || '') + '\n수정 후 재시도(자가수정 +1, 한도 3회).\n');
process.exit(2);
