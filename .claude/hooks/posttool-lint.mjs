#!/usr/bin/env node
// PostToolUse: 방금 수정한 .swift 파일만 swiftlint autocorrect(소프트). 항상 exit 0(비차단).
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const ti = input.tool_input || {};
const fp = String(ti.file_path || ti.path || '');
if (!fp.endsWith('.swift')) process.exit(0);

// swiftlint CLI 가 있을 때만(없으면 SPM 빌드타임 플러그인이 처리) — 비차단.
const has = spawnSync('bash', ['-lc', 'command -v swiftlint'], { encoding: 'utf8' });
if (has.status === 0) {
  spawnSync('swiftlint', ['--fix', '--quiet', fp], { stdio: 'ignore' });
}
process.exit(0);
