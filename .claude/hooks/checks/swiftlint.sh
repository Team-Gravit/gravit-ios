#!/usr/bin/env bash
# SwiftLint strict. CLI 가 있으면 실행, 없으면 비차단(SPM build-tool plugin 이 빌드타임에 처리).
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
cd "$ROOT" || exit 0

if command -v swiftlint >/dev/null 2>&1; then
  if ! out="$(swiftlint lint --strict --quiet 2>&1)"; then
    echo "$out"
    exit 1
  fi
  exit 0
else
  # CLI 부재: D-LINT 가 SPM plugin 이므로 빌드(--full)에서 강제됨. fast 단계는 비차단.
  echo "swiftlint CLI 부재 — SPM plugin 이 빌드타임에 검사(fast 비차단)." >&2
  exit 0
fi
