# 규칙 — 권장 패턴 (이렇게 하자)

> 안티패턴의 반대편. 근거: [[architecture]]·[[api-contract]]·[[ui-conventions]].

## 타입·계약
- ✅ 응답은 Codable 모델 + Core 정규화 레이어(`APIError`, `Paged<T>`) 경유. 옵셔널은 명시적으로 안전 처리(`guard let`/기본값).
- ✅ 스펙 enum 은 Swift `enum: String, Codable` + 미지값 대비 `unknown` 케이스(디코딩 견고성).

## 아키텍처
- ✅ 화면 = 얇은 `@Observable` 모델 + 프로토콜 Service 의존(mock 주입 가능). 네트워킹은 Core 에 격리.
- ✅ async/await 구조적 동시성. UI 갱신 `@MainActor`. 공유 상태 `actor`.
- ✅ 레이어 의존 단방향(App→Features→Shared→Core).

## 시각
- ✅ DS 토큰만. Dynamic Type·다크모드·SafeArea 우선. SF Symbols. 4상태 공용 뷰 재사용.

## 흐름
- ✅ 한 번에 하나 → 게이트(fast/--full/--with-tests) → 리뷰 패킷 → 정지·승인.
- ✅ 비가역/외부는 코드/설정 구조만, 실행은 사람.
- ✅ 막히면(스펙 부재/모순) 추측 말고 멈춰 질문(🙋🏻).

관련: [[antipatterns]] · [[hooks]]
