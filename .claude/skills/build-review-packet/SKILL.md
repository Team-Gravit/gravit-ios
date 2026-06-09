---
name: build-review-packet
description: 한 항목 완료 직전 사람 검수용 리뷰 패킷(§A~F)을 작성하고 정지한다. 승인 전 다음 항목으로 넘어가지 않는다.
---

# 리뷰 패킷 → 정지

다음 §A~F 를 출력한 뒤 **정지**한다. 사람 승인 전 다음 항목 금지.

- **§A 항목**: checklist id, 무엇을 했는지 1–2줄.
- **§B 변경**: 추가/수정 파일 목록(경로), 핵심 diff 요지.
- **§C 자산/시각**: 사용한 Figma 프레임(또는 "없음→자체보완"), DS 토큰 매핑, HIG 결정, **명세에 없어 만들지 않은 것**.
- **§D 게이트**: `validate-state`/`swiftlint`/`token-lint`/`xcodebuild build`/`test` 결과(green 증빙).
- **§E 동작 확인**: 4상태(Empty/Loading/Error/Data) + Dynamic Type + 다크모드 + 스냅샷 캡처/요지.
- **§F 결정/위험**: 새 결정(있으면 `decisions` 반영 제안), 열린 항목 영향, 사람 전용 선행(있으면).

## 정지 규칙
- 비가역/외부(배포·TestFlight·서명·푸시키·시크릿)는 **코드/설정만** 만들고 §F 에 "사람 실행 필요"로 표기.
- 게이트 red 면 패킷 대신 자가수정(한도 3회). 초과 시 `manual_review` 태깅 후 사람 보고.
