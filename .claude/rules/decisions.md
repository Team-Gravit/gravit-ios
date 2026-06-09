# 규칙 — 확정 결정 (Locked Decisions)

> 한 번 잠근 결정은 **재논의 금지**. 화면마다 다시 묻지 않는다. 각 결정에 근거를 기록한다. 변경이 필요하면 명시적으로 이 파일을 갱신하고 사유를 남긴다.

## 플랫폼·아키텍처
- **D-iOS-MIN** — 최소 배포 타깃 **iOS 18**. 근거: 직전 메이저(N−1), 활성 기기 약 96% 포괄, 모던 스택(`@Observable` iOS 17+, NavigationStack iOS 16+) 손실 없음.
- **D-ARCH** — **MV(Model-View) + `@Observable`** + 얇은 Service/Store 레이어. 근거: Observation 도입 후 SwiftUI 권장 방향, 1인·초심자에 보일러플레이트 최소.
- **D-CONCURRENCY** — async/await 기반. **초기 Swift 동시성 완화 모드 → 점진적 strict**. 근거: 초심자 진입장벽 완화, 안정화 후 안전성 강화.
- **D-BOUNDARY** — 아키텍처 경계는 **단일 앱 타깃 + 폴더 컨벤션(App/Core/Shared/Features) + SwiftLint 커스텀 룰**로 강제(SPM 멀티모듈은 규모 확대 시 재평가). 근거: D-ARCH 와 일관, 1인 초기 오버헤드 회피.

## 기술 스택 (고정 — 임의 변경 금지)
- UI: **SwiftUI**. 네트워킹: **URLSession + async/await + Codable**(Alamofire 미사용). 패키지: **SPM**(CocoaPods 미사용).
- 토큰 저장: **Keychain**. 네비게이션: **NavigationStack + 라우터**. 푸시: **FirebaseMessaging(FCM) → APNs**.
- 프로젝트 생성: **D-PROJGEN = XcodeGen(`project.yml`)**. 근거: 결정적·리뷰 가능·게이트 친화.
- 테스트: **D-SNAP = `pointfreeco/swift-snapshot-testing`**(SPM). 린트: **D-LINT = SwiftLint SPM build tool plugin**. 토큰 린트: **D-TOKENLINT = 경량 스크립트**(`.swift` 내 raw hex/매직 숫자 탐지).

## 인증 (계약 의존 — API-N 참조)
- **D-AUTH-1 (G1)** — iOS 소셜로그인은 **`/api/v1/oauth/{provider}` AuthCode 플로우**를 **`ASWebAuthenticationSession`** 으로 재사용(카카오·네이버·구글 단일 경로). 근거: 백엔드 변경 0. (안드 전용 `/oauth/android*` IdToken 경로는 audience 가 안드 기준이라 iOS 미사용.)
- **D-AUTH-2 (G2)** — **Sign in with Apple 추가**(App Store 가이드라인 4.8 대응). 백엔드 신규 provider/엔드포인트 **의존**(요청 전달됨, 도착 전까지 UI 자리만 두고 배선 보류).

## iOS invariant (웹과 반전 주의)
- **Dynamic Type · 다크모드 · 다양한 기기폭 적응이 필수**다. (백오피스 웹의 "반응형·다크 금지/1280 단일폭"을 그대로 옮기지 않는다 — 정반대.)
- raw hex·매직 px 금지, **DS 토큰만**. → [[ui-conventions]]

## 열린 항목 (외부 확인 대기 — 추측 금지, 도착 시 이 파일 갱신)
- **access/refresh 토큰 수명** — 사용자 앱 백엔드 값 확인 후 고정. (Swagger 는 `/auth/reissue` 만 노출.)
- **Sign in with Apple 백엔드 엔드포인트** — 백엔드 팀 작업 중.
- **딥링크 전체 스킴** — 안드 최신 코드 수령 후 확정. (Swagger 상 푸시 `NEW_CONTENT` 가 `targetId=unitId` 전달 = 유닛 딥링크 존재 확인됨.)
- 계약 정합성: **에러 키 `error`/`errorCode` 혼재**, **페이징 0-base/1-base 혼재** → 네트워킹/디코딩 레이어에서 정규화 + 백엔드 확인. → API-N

관련: [[source-of-truth]] · [[api-contract]] · [[ui-conventions]]

## 빌드 브링업 조정 (Step 0)
- D-LINT: SwiftLint 도입을 **SPM 플러그인 → CLI(brew)** 로 변경. 사유: swift-syntax 버전 충돌(snapshot-testing과 비호환)로 SPM 해석 실패. 게이트 swiftlint.sh 는 CLI 우선이라 기능 동일.
- Firebase(FCM): 도입 시점을 **step-10(PUSH)** 로 연기. 사유: 의존성 그래프 경량화. project.yml 에 주석으로 보존.
