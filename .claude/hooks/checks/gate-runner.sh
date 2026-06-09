#!/usr/bin/env bash
# 게이트 러너: OK 또는 "FAIL\n{사유}" 출력. Swift 는 컴파일=타입체크라 빌드는 --full 에서만.
#   인자 없음   = fast        : validate-state + swiftlint(strict) + token-lint   (Stop 훅·매 턴)
#   --full      = fast + build : + xcodebuild build                              (커밋/리뷰패킷 전)
#   --with-tests= full + tests : + xcodebuild test(유닛+스냅샷)                   (화면 완료/QA)
set -uo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MODE="${1:-fast}"
FAILED=()

run() { # name cmd...
  local name="$1"; shift
  if ! out="$("$@" 2>&1)"; then FAILED+=("[$name] ${out}"); fi
}

run "validate-state" node   "$HERE/validate-state.mjs"
run "swiftlint"      bash   "$HERE/swiftlint.sh"
run "token-lint"     node   "$HERE/token-lint.mjs"

if [[ "$MODE" == "--full" || "$MODE" == "--with-tests" ]]; then
  run "build" bash "$HERE/xcodebuild-build.sh"
fi
if [[ "$MODE" == "--with-tests" ]]; then
  run "tests" bash "$HERE/xcodebuild-test.sh"
fi

if [[ ${#FAILED[@]} -eq 0 ]]; then
  echo "OK"; exit 0
else
  echo "FAIL"
  for f in "${FAILED[@]}"; do echo "- $f"; done
  exit 1
fi
