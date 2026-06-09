#!/usr/bin/env node
// 토큰 린트: App/Features/Shared 의 .swift 에서 raw hex·하드코딩 폰트 크기·Color(red:) 탐지.
// 토큰 정의 파일은 token-lint.allow.txt(접미사 매칭)로 제외. 위반 시 exit 1 + 목록.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));     // .claude/hooks/checks
const root = join(here, '..', '..', '..');                 // 프로젝트 루트
const SCAN = ['App', 'Features', 'Shared'].map(d => join(root, d)).filter(existsSync);

let allow = [];
try { allow = readFileSync(join(here, 'token-lint.allow.txt'), 'utf8').split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#')); } catch { /* none */ }
const allowed = (f) => allow.some(a => f.endsWith(a));

const RULES = [
  [/#[0-9A-Fa-f]{3,8}\b/, 'raw hex 색상'],
  [/\bColor\s*\(\s*red\s*:/, 'Color(red:…) 직접 생성'],
  [/\bUIColor\s*\(\s*red\s*:/, 'UIColor(red:…) 직접 생성'],
  [/\.system\(\s*size\s*:/, '하드코딩 폰트 크기(.system(size:))'],
];

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (n.endsWith('.swift')) out.push(p);
  }
  return out;
}

const hits = [];
for (const base of SCAN) {
  for (const file of walk(base)) {
    if (allowed(file)) continue;
    const text = readFileSync(file, 'utf8').split('\n');
    text.forEach((line, i) => {
      if (line.trim().startsWith('//')) return;
      for (const [re, why] of RULES) if (re.test(line)) hits.push(`${relative(root, file)}:${i + 1} ${why}`);
    });
  }
}

if (hits.length) { console.log('토큰 위반 ' + hits.length + '건 (DS 토큰 사용):\n' + hits.slice(0, 50).join('\n')); process.exit(1); }
process.exit(0);
