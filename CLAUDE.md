# Gravit iOS — CLAUDE.md (상시 로드)

Gravit(CS 학습 플랫폼) **사용자 앱** iOS 네이티브(SwiftUI). 웹/안드는 있고 iOS 신규. 1인 개발.

## 법칙 (예외 없음)
1. **사실은 `.claude/spec/` 에서만.** 코드↔spec 충돌 시 spec 승. spec 은 읽기전용(`00_INDEX.md` 만 예외).
2. **한 번에 하나.** 진행 권위는 `.claude/build-state.json`(IN_PROGRESS ≤1).
3. **게이트 통과 전 "완료" 금지.** fast/--full/--with-tests. 상세 `.claude/rules/hooks.md`.
4. **사람 게이트.** 항목마다 리뷰 패킷 후 정지·승인. 비가역/외부(배포·TestFlight·서명·푸시키·시크릿)는 코드/설정만, 실행은 사람.
5. **멈춤 규칙.** 스펙에 없거나 모순이고 결정으로도 안 풀리면 코드 금지·질문(🙋🏻). 환각(없는 엔드포인트/필드) 금지.

## 시작 시
- `build-orchestrator` 스킬 따르기 → Phase 0 복구(재개점 = 가장 이른 비완료) → 한 번에 하나 루프.
- 화면 항목은 `implement-one-screen`, 마감은 `build-review-packet`.

## 지도
- SoT: `.claude/spec/` — `00_INDEX`(권위표) · `ios-architecture`(ARCH) · `ios-api-notes`(API-N) · `api/openapi.json`(계약, **사람 vendoring**) · `ios-screens-spec`(SC, 자산 후) · `DS-iOS-*`(시각, 자산 후).
- 규칙: `.claude/rules/` — source-of-truth · decisions · antipatterns · good-patterns · architecture · api-contract · ui-conventions · hooks.
- 단계: `.claude/resource/phases/`. 리뷰어: `.claude/agents/`(3종, 셋 다 PASS 필요).

## 확정 결정 / 열린 항목
- 결정: `.claude/rules/decisions.md` (iOS18 · MV+@Observable · AuthCode 로그인 · Sign in with Apple · XcodeGen · SwiftLint · snapshot 등).
- 열린 항목: 토큰 수명(백엔드) · Apple 로그인 엔드포인트(백엔드) · 딥링크 스킴(안드 코드) · 에러키/페이징 정규화(확인). → 추측 금지.

## 환경
- macOS + Xcode + Node + XcodeGen 필요. 설치·사람 선행은 `HARNESS.md`.
