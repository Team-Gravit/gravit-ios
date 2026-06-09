# 규칙 — 훅·게이트 동작 (단일 권위)

> 훅·게이트의 **사실은 이 파일이 권위**다. CLAUDE.md·HARNESS.md 는 여기로 가리키기만 한다.
> 배선: `.claude/settings.json`. 스크립트: `.claude/hooks/`(진입점) + `.claude/hooks/checks/`(검증).

## hooks/ 구조
- `hooks/` — settings.json 이 직접 부르는 **진입점**(Node): `session-start.mjs` · `pretool-guard.mjs` · `posttool-lint.mjs` · `stop-gate.mjs`.
- `hooks/checks/` — 진입점이 호출하는 **결정적 검증**: `gate-runner.sh`(묶음) · `validate-state.mjs` · `spec-presence.mjs` · `token-lint.mjs`(+`token-lint.allow.txt`) · `swiftlint.sh` · `xcodebuild-build.sh` · `xcodebuild-test.sh`.

## 배선된 훅 (settings.json)
| 이벤트 | 매처 | 스크립트 | 동작 |
|---|---|---|---|
| **SessionStart** | (전체) | `session-start.mjs` | build-state 재개 항목·무결성 + spec 파일명 정합(spec-presence) 경고 주입. **비차단**(exit 0). |
| **PreToolUse** | `Bash`·`Write`·`Edit`·`MultiEdit` | `pretool-guard.mjs` | 위험/비가역 차단(exit 2). |
| **PostToolUse** | `Write`·`Edit`·`MultiEdit` | `posttool-lint.mjs` | 수정한 `**/*.swift` 만 `swiftlint --fix`(autocorrect). **비차단**(exit 0). |
| **Stop** | (전체) | `stop-gate.mjs` | 완료 선언 전 **fast 게이트** 강제. red 면 정지 차단(exit 2)→자가수정 유도. |

## 게이트 모드 (`checks/gate-runner.sh`)
출력 `OK` 또는 `FAIL\n{사유}`. Swift 는 컴파일=타입체크라 무거운 빌드는 fast 에서 제외.
- **fast**(인자 없음) = `validate-state` + `swiftlint(strict)` + `token-lint`. **Stop 훅이 매 턴 실행**(가볍게).
- **`--full`** = fast + `xcodebuild-build`(컴파일=타입체크). **커밋/리뷰패킷 직전** 오케스트레이터가 실행.
- **`--with-tests`** = full + `xcodebuild-test`(유닛 + **스냅샷**). **화면 완료/QA**.
- 근거: 매 턴 풀빌드 비용 제거 — Stop 은 fast, 의미있는 체크포인트에서만 full/tests.

## PreToolUse 차단 대상 (pretool-guard.mjs)
- Bash: `rm -rf /|~|..`, `git push`(--force 포함), `gh release|pr merge|repo delete`, **`fastlane`(pilot/deliver/match)·`xcrun altool|notarytool`·`pod trunk push`**(배포/업로드), `curl | sh`, `> .claude/spec/` 리다이렉트.
- Write/Edit: `.claude/spec/`(**`00_INDEX.md` 만 예외**) · `.env*` · **`*.p8`(APNs 키)** · **`GoogleService-Info.plist`** · 서명/프로비저닝(`*.mobileprovision`, `*.p12`) · 시크릿 `*.xcconfig`. → spec 읽기전용·비밀값/서명은 사람. → [[antipatterns]]

## Stop 게이트 (stop-gate.mjs → gate-runner.sh fast)
- 프로젝트 스캐폴드 이전(=`project.yml`/`.xcodeproj` 없음)에는 게이트 대상 없음 → **통과**. Step 0 이후 활성화.
- red → 정지 차단(자가수정). **자가수정 한도 3회**(`build-state.json.retry`). 초과 또는 `manual_review` 태그 → 데드락 방지로 정지 허용 + 사람 검수.
- **token-lint**(`checks/token-lint.mjs`): `App/`·`Features/`·`Shared/` 의 raw hex(`#`/`Color(red:…)`)·매직 숫자(폰트/패딩) 탐지. 토큰 정의 파일은 `token-lint.allow.txt` 로 제외. → [[ui-conventions]]

## 상태·설치 무결성
- **validate-state.mjs**: `IN_PROGRESS` ≤ 1 · checklist `id` 유일 · `status` ∈ {TODO,IN_PROGRESS,COMPLETED,SKIPPED,manual-review}. fast 게이트(매 턴) + SessionStart.
- **spec-presence.mjs**: `spec/` 의 SoT 문서가 참조와 같은 파일명으로 있는지(특히 `api/openapi.json` vendoring 여부, `SC`/`DS` 채움 여부). **SessionStart 비차단 경고**.

## 경로 계약 (변경 시 동기화 필수)
- 권위 상태 파일: **`.claude/build-state.json`**(단일·top-level). 스크립트는 자기 위치 기준 상대경로(`stop-gate.mjs`·`session-start.mjs` → `../build-state.json`, `validate-state.mjs` → `../../build-state.json`).
- 검증 묶음: `stop-gate.mjs` → `hooks/checks/gate-runner.sh`.

관련: [[antipatterns]] · [[good-patterns]]
