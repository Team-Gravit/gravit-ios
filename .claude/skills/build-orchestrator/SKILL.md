---
name: build-orchestrator
description: Gravit iOS 빌드 전체 흐름의 소유자. 진행 재개·한 번에 하나·게이트·리뷰어·리뷰 패킷·사람 승인 정지를 강제한다. 빌드/구현 작업 시작 시 항상 이 스킬을 먼저 따른다.
---

# 빌드 오케스트레이터

## Phase 0 — 복구 (매 시작)
1. `.claude/build-state.json` 읽기. `validate-state` 통과 확인(IN_PROGRESS≤1·id유일·enum). 손상이면 **멈추고 보고(🙋🏻)**.
2. 재개점 = checklist 의 **가장 이른 비완료**(IN_PROGRESS 우선, 없으면 첫 TODO).
3. `spec-presence` 경고 확인(openapi.json 투입·SC/DS 채움). 계약/동작 gap 이면 멈춤 규칙.

## 한 번에 하나 루프
1. 재개 항목을 `IN_PROGRESS` 로(동시 1개만). 화면이면 **`implement-one-screen`** 스킬을 따른다.
2. 구현. **추측 금지** — 스펙 부재/모순이면 멈춰 질문(🙋🏻). 비가역/외부 작업은 코드/설정만(사람 위임).
3. 게이트: 작업 중 fast(Stop 훅 자동). 항목 종료 직전 **`--full`**, 화면/QA 는 **`--with-tests`**. red 면 자가수정(한도 3회) 후 재시도, 초과면 `manual_review` 태깅.
4. 리뷰어 3종 호출: `spec-conformance` · `architecture` · `ios-ui-conformance`. 결과를 `harness/review/<id>.json` 에 기록.
5. **셋 다 PASS + 게이트 green** 이어야 `COMPLETED`. 아니면 `COMPLETED` 금지.
6. **`build-review-packet`** 스킬로 리뷰 패킷 작성 → **정지**. 사람 승인 전 다음 항목 금지.
7. 승인되면 `build-state` 갱신(상태·ts·gate·log) 후 다음 항목.

## 불변
- IN_PROGRESS 는 항상 ≤1. `.claude/spec/` 수정 금지. 게이트 red 를 green 으로 보고 금지.
- 규칙 우선순위·멈춤 규칙: `.claude/rules/source-of-truth.md`.
- 단계 상세: `.claude/resource/phases/`.
