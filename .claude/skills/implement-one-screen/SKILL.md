---
name: implement-one-screen
description: 화면 하나를 SoT 기준으로 구현하는 절차. Figma 인테이크 → 엔드포인트 매핑 → View+@Observable+Service → 4상태/토큰 → 테스트/리뷰. 화면 단위 항목에서 사용.
---

# 화면 1개 구현

## 0) 자산 인테이크 (먼저)
- **SC**(`ios-screens-spec.md`)에서 해당 화면의 동작/IA/상태전이/검증을 읽는다. **비어 있거나 모순**이면 동작/계약 gap → **멈추고 질문(🙋🏻)**.
- **Figma**: 프레임이 있으면 시각 근거. 없으면 `DS-iOS` → 토큰+기존 화면 관례로 **자체 보완**(중단 없음). 시각은 Figma 무권한 영역(동작/필드 아님)임을 지킨다. 사용/보완 여부 기록(→ §C).

## 1) 계약 매핑
- 화면 → 엔드포인트를 `API-N §7 인벤토리` 기준으로 매핑. 필드는 `openapi.json` 에서 확인. **없는 필드/엔드포인트 생성 금지.**

## 2) 구현 (ARCH 패턴)
- `Features/{Screen}/`: `View`(SwiftUI) + `Model`(`@Observable`, 액션 `async`) + Core `Service` 프로토콜 의존(mock 주입).
- 네트워킹은 Core 경유(정규화된 `APIError`/`Paged<T>`). 강제언래핑 금지.
- **4상태**(Empty/Loading/Error+재시도/Data). **DS 토큰만**. Dynamic Type·다크모드.

## 3) 검증
- `--with-tests` 게이트(컴파일 + 유닛 + **스냅샷**: 라이트/다크·대표 Dynamic Type).
- 리뷰어 3종 PASS 확인.

## 4) 마감
- `build-review-packet` 작성 → 정지. 승인 후 `build-orchestrator` 가 상태 갱신.

## 금지
- 한 번에 두 화면. 스펙 추측. spec/ 수정. 게이트 우회.
