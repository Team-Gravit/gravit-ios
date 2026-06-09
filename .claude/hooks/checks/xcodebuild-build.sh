#!/usr/bin/env bash
# 컴파일=타입체크. XcodeGen 으로 프로젝트 생성 후 시뮬레이터용 build.
# 환경변수로 조정: SCHEME(기본 Gravit), SIM(기본 'generic/platform=iOS Simulator').
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
cd "$ROOT" || { echo "루트 진입 실패"; exit 1; }

SCHEME="${SCHEME:-Gravit}"
SIM="${SIM:-generic/platform=iOS Simulator}"

# project.yml 만 있고 .xcodeproj 없으면 생성
if [[ -f project.yml ]] && ! ls -d *.xcodeproj >/dev/null 2>&1; then
  if command -v xcodegen >/dev/null 2>&1; then xcodegen generate >/dev/null 2>&1; else echo "xcodegen 미설치 (brew install xcodegen)"; exit 1; fi
fi

if ! command -v xcodebuild >/dev/null 2>&1; then echo "xcodebuild 부재 — Xcode 필요(macOS)"; exit 1; fi

set -o pipefail
if out="$(xcodebuild build -scheme "$SCHEME" -destination "$SIM" -quiet 2>&1)"; then
  exit 0
else
  echo "$out" | tail -n 40
  exit 1
fi
