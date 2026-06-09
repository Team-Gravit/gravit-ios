#!/usr/bin/env node
// PreToolUse: 위험·비가역·시크릿·spec 쓰기 차단. 차단 시 exit 2 + stderr 사유.
import { readFileSync } from 'node:fs';

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const tool = input.tool_name || '';
const ti = input.tool_input || {};

function block(reason) { process.stderr.write('차단(PreToolUse): ' + reason + '\n→ 코드/설정 구조만 만들고 실행/입력은 사람이 직접.\n'); process.exit(2); }

// 1) Bash 위험·비가역 명령
if (tool === 'Bash') {
  const cmd = String(ti.command || '');
  const danger = [
    [/\brm\s+-rf\s+(\/|~|\.\.)/, '파괴적 rm -rf'],
    [/\bgit\s+push\b/, 'git push (원격 반영은 사람)'],
    [/\bgh\s+(release|pr\s+merge|repo\s+delete)\b/, 'gh 비가역 작업'],
    [/\bfastlane\s+(pilot|deliver|match)\b/, 'fastlane 배포/업로드/서명'],
    [/\bxcrun\s+(altool|notarytool)\b/, 'App Store 업로드/공증'],
    [/\bpod\s+trunk\s+push\b/, 'CocoaPods 배포'],
    [/curl\s+[^|]*\|\s*sh/, 'curl | sh'],
    [/>\s*\.claude\/spec\//, 'spec/ 리다이렉트 쓰기'],
    [/\b(xcodebuild|fastlane)\b.*\b(-exportArchive|gym)\b/, '아카이브 export/배포'],
  ];
  for (const [re, why] of danger) if (re.test(cmd)) block(why + ` — \`${cmd.slice(0, 80)}\``);
  process.exit(0);
}

// 2) 파일 쓰기 보호 (spec 읽기전용 + 시크릿/서명)
if (tool === 'Write' || tool === 'Edit' || tool === 'MultiEdit') {
  const fp = String(ti.file_path || ti.path || '');
  if (/\.claude\/spec\//.test(fp) && !/00_INDEX\.md$/.test(fp)) block(`spec/ 읽기전용 — ${fp}`);
  const secrets = [
    [/(^|\/)\.env(\.|$)/, '.env 시크릿'],
    [/\.p8$/, 'APNs 인증키(.p8)'],
    [/GoogleService-Info\.plist$/, 'Firebase 설정 plist'],
    [/\.(mobileprovision|p12|cer)$/, '서명/프로비저닝'],
  ];
  for (const [re, why] of secrets) if (re.test(fp)) block(`${why} — ${fp}`);
  process.exit(0);
}

process.exit(0);
