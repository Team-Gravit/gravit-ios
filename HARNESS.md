# HARNESS.md — 설치 · 사용 · 사람 선행

## 1. 전제 도구 (macOS)
- **Xcode**(iOS 18 SDK) — App Store/`xcode-select`. `xcodebuild` 사용 가능.
- **Node 18+** — 훅(.mjs) 실행.
- **XcodeGen** — `brew install xcodegen`.
- (선택) **SwiftLint CLI** — `brew install swiftlint`. 없어도 SPM 빌드타임 플러그인이 검사.
- Claude Code(데스크톱/CLI) — 이 리포를 열면 `.claude/`(settings·hooks·rules·spec·agents·skills·build-state)가 자동 적용.

## 2. 최초 세팅 순서
1. 이 트리를 repo 루트에 풀기(`.claude/`, `project.yml`, `CLAUDE.md`, `HARNESS.md`).
2. **Swagger vendoring**: `curl -s https://grav-it-dev.inuappcenter.kr/v3/api-docs -o .claude/spec/api/openapi.json` (전체 JSON).
3. `xcodegen generate` → `Gravit.xcodeproj` 생성.
4. Claude Code 에서 시작 → `build-orchestrator` 가 `build-state.json` 재개점(=`step-0:SCAFFOLD`)부터 진행.

## 3. 게이트 수동 실행 (참고)
- `bash .claude/hooks/checks/gate-runner.sh`            # fast
- `bash .claude/hooks/checks/gate-runner.sh --full`     # + 컴파일
- `bash .claude/hooks/checks/gate-runner.sh --with-tests` # + 유닛/스냅샷
- 스킴/시뮬: `SCHEME=Gravit SIM_NAME="iPhone 16" bash .claude/hooks/checks/xcodebuild-test.sh`

## 4. 사람 전용 선행 (코드로 대체 불가 — 병렬 진행 권장)
- **Apple Developer Program** 가입(연 $99). 팀ID → `project.yml` `DEVELOPMENT_TEAM`.
- **APNs 인증키(.p8)** 생성 + Firebase 콘솔 업로드.
- **Firebase iOS 앱 등록** → `GoogleService-Info.plist`(앱에 추가, **하네스가 쓰기 차단**하므로 직접 배치).
- **소셜 3사 iOS 클라이언트 ID / URL scheme**(카카오·네이버·구글) → Step 2 에서 Info.plist 반영.
- **Sign in with Apple** capability 활성화 + 백엔드 엔드포인트(백엔드 팀, 열린 항목).
- 배포(TestFlight/App Store), 서명/프로비저닝 — 전부 사람.

## 5. 동작 원리 요약
- 매 턴 종료 시 **Stop 훅**이 fast 게이트 강제(red 면 완료 차단·자가수정 3회).
- **PreToolUse** 가 위험·비가역·시크릿·spec 쓰기 차단.
- 항목마다 **리뷰어 3종 PASS + 게이트 green** → 리뷰 패킷 → **사람 승인** → 다음.
- 막히면 멈춰 질문(🙋🏻). 상세 법칙: `CLAUDE.md`, `.claude/rules/`.
