#!/usr/bin/env bash
# 유닛 + 스냅샷 테스트. 시뮬레이터 이름은 환경에 맞게: SIM_NAME(기본 'iPhone 16').
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
cd "$ROOT" || { echo "루트 진입 실패"; exit 1; }

SCHEME="${SCHEME:-Gravit}"
SIM_NAME="${SIM_NAME:-iPhone 16}"

if [[ -f project.yml ]] && ! ls -d *.xcodeproj >/dev/null 2>&1; then
  command -v xcodegen >/dev/null 2>&1 && xcodegen generate >/dev/null 2>&1
fi
if ! command -v xcodebuild >/dev/null 2>&1; then echo "xcodebuild 부재 — Xcode 필요"; exit 1; fi

set -o pipefail
if out="$(xcodebuild test -scheme "$SCHEME" -destination "platform=iOS Simulator,name=$SIM_NAME" -quiet 2>&1)"; then
  exit 0
else
  echo "$out" | tail -n 60
  exit 1
fi
