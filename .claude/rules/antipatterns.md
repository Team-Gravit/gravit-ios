# 규칙 — 안티패턴 (하지 말 것)

> 발견 즉시 수정. 다수는 게이트/훅이 자동 차단한다. 근거: [[source-of-truth]]·[[architecture]]·[[api-contract]]·[[ui-conventions]].

## 타입·계약
- ❌ 강제 언래핑 `!` / `try!` / `as!` 무검증 캐스팅 / 응답을 Codable 디코딩 없이 사용.
- ❌ Swagger(`spec/api/openapi.json`)에 없는 **엔드포인트·필드·쿼리 파라미터 생성(환각)**.
- ❌ enum 값 임의 추가·변경. 스펙에 없는 상태 가정.
- ❌ **Admin(`/api/v1/admin/**`)·test(`/api/v1/test/**`) 엔드포인트 사용.**
- ❌ 토큰 수명·딥링크 스킴 등 **열린 항목을 추측으로 확정**(→ 멈춰 질문 🙋🏻). → [[decisions]]

## 아키텍처
- ❌ `Features/{a}` 가 `Features/{b}` 직접 import. (→ `Shared`/`Core` 경유)
- ❌ 상대경로 `../../` 로 레이어 가로지르기.
- ❌ 도입 금지 라이브러리: **Alamofire**(→URLSession), 무거운 DI(**Swinject** 등, → init 주입/Environment), **CocoaPods**(→SPM), async/await 로 충분한데 **RxSwift/대규모 Combine**, 서드파티 네비게이션 프레임워크.
- ❌ ViewModel 풀스택 남발(→ MV + 얇은 `@Observable`).

## 시각
- ❌ raw hex(`Color(hex:)` 직접)·매직 px(`.padding(16)`, 하드코딩 폰트 크기). **DS 토큰만**.
- ❌ DS 토큰/공용 컴포넌트 우회한 임의 스타일.
- ❌ **(웹과 반전)** 고정폭 가정 · **다크모드 미대응** · **Dynamic Type 무시** · SafeArea 무시. iOS 는 적응형·다크·Dynamic Type 이 **필수**다.

## 흐름·안전
- ❌ 여러 화면/항목 동시 구현. **한 번에 하나**(체크리스트 1항목, `IN_PROGRESS` 1개).
- ❌ 게이트 red 상태로 "완료" 선언. (Stop 훅 차단 → [[hooks]])
- ❌ `.claude/spec/` 수정(`00_INDEX.md` 만 예외). (PreToolUse 훅 차단)
- ❌ 비가역/외부 작업 직접 실행: TestFlight/App Store 업로드(`fastlane pilot/deliver`, `xcrun altool/notarytool`), 서명/프로비저닝 조작, APNs `.p8`·`GoogleService-Info.plist`·`.env` 시크릿 입력, `git push`. → **코드/설정 구조만 만들고 사람에게 위임.**
- ❌ 불명확한 명세를 추측으로 채우기. → 멈춰 질문(🙋🏻).
