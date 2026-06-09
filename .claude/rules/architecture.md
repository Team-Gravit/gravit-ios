# 규칙 — 아키텍처 경계 (강제 포인트)

> 아키텍처 전체 권위는 `spec/ios-architecture.md`(ARCH). 이 파일은 **경계·의존 규칙만** 고정한다.

## 의존 방향 (위→아래만, 역방향 금지)
```
App  →  Features  →  Shared  →  Core
```
- `Core`(네트워킹·인증·Keychain·라우터·DS·FCM)는 상위를 import 하지 않는다.
- `Features/{A}` 는 `Features/{B}` 를 직접 import 하지 않는다 → `Shared`/`Core` 로 승격.
- 상대경로 `../../` 로 레이어 가로지르기 금지. (D-BOUNDARY: SwiftLint 커스텀 룰로 강제)

## 모듈 경계 형태 (D-BOUNDARY)
- 초기: **단일 앱 타깃 + 폴더 컨벤션**(App/Core/Shared/Features) + SwiftLint 룰. SPM 멀티모듈은 규모 확대 시 재평가.

## 서비스 경계 (테스트 가능성)
- 화면 모델(`@Observable`)은 **프로토콜로 정의된 Service** 에 의존한다(`protocol XxxService`). 실제 구현은 `App` 루트에서 주입, 프리뷰/테스트는 mock 주입.
- 네트워킹 세부(URLSession·디코딩·에러/페이징 정규화)는 `Core` 에 격리 — Feature 가 직접 URLSession 만지지 않는다.

## 상태 규칙
- 화면 상태는 얇은 `@Observable` 모델. 공유 가변 상태는 `actor`/`@MainActor` 격리. UI 갱신은 `@MainActor`.

관련: [[source-of-truth]] · [[antipatterns]] · [[good-patterns]] · ARCH(`spec/ios-architecture.md`)
