#!/usr/bin/env node
// spec/ SoT 문서 정합 검사. 경고만 출력(SessionStart 비차단). 게이트엔 미포함.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)); // .claude/hooks/checks
const spec = join(here, '..', '..', 'spec');
const warn = [];

const need = ['00_INDEX.md', 'ios-architecture.md', 'ios-api-notes.md'];
for (const f of need) if (!existsSync(join(spec, f))) warn.push(`spec/${f} 없음`);

if (!existsSync(join(spec, 'api', 'openapi.json'))) {
  warn.push('spec/api/openapi.json 미투입 — Swagger 스냅샷을 vendoring 해야 계약 작업 가능(spec/api/README.md 참고).');
}
if (!existsSync(join(spec, 'ios-screens-spec.md'))) {
  warn.push('spec/ios-screens-spec.md 미작성 — 화면(SC)은 Figma/안드 자산 수령 후 화면별로 채움.');
}
// DS-iOS 토큰 존재 여부(대략)
import('node:fs').then(({ readdirSync }) => {
  try {
    const ds = readdirSync(spec).filter(n => n.startsWith('DS-iOS'));
    if (ds.length === 0) warn.push('DS-iOS-* 미작성 — 토큰 값은 Figma 수령 후.');
  } catch { /* noop */ }
  if (warn.length) process.stdout.write('[spec-presence] ' + warn.join(' | ') + '\n');
  process.exit(0);
});
