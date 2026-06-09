#!/usr/bin/env node
// SessionStart: 재개 항목 + 상태 무결성 + spec 정합 경고를 컨텍스트에 주입(비차단, exit 0).
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url)); // .claude/hooks
const statePath = join(here, '..', 'build-state.json');
const lines = [];

try {
  const s = JSON.parse(readFileSync(statePath, 'utf8'));
  const list = s.checklist || [];
  const inprog = list.filter(c => c.status === 'IN_PROGRESS');
  const resume = list.find(c => c.status === 'IN_PROGRESS') || list.find(c => c.status === 'TODO');
  lines.push(`[build-state] 재개 항목: ${resume ? resume.id : '(없음 — 전부 완료/스킵)'}`);
  if (inprog.length > 1) lines.push(`⚠️ IN_PROGRESS 가 ${inprog.length}개 — 상태 손상. 멈추고 보고(🙋🏻).`);
} catch {
  lines.push('[build-state] 읽기 실패 — .claude/build-state.json 확인 필요.');
}

// spec 정합 경고(비차단)
try {
  const sp = spawnSync('node', [join(here, 'checks', 'spec-presence.mjs')], { encoding: 'utf8' });
  if (sp.stdout && sp.stdout.trim()) lines.push(sp.stdout.trim());
} catch { /* noop */ }

process.stdout.write(lines.join('\n') + '\n');
process.exit(0);
