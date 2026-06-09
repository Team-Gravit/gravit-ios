# ARCH — iOS 아키텍처 · 스택 · 횡단정책 (SoT)

> 아키텍처·기술스택·Step 절차·횡단정책(인증/에러/네트워킹)의 최종 권위. 결정의 근거·재논의 금지는 `rules/decisions.md`. 충돌 우선순위는 `00_INDEX`.

## 1. 범위
Gravit 사용자 앱(end-user) iOS 네이티브. SwiftUI. **Admin 엔드포인트·백오피스 기능은 범위 밖.** 결제 없음·오프라인 없음(A-5).

## 2. 기술 스택 (고정)
| 영역 | 채택 |
|---|---|
| 언어·UI | Swift · SwiftUI |
| 최소 OS | iOS 18 (D-iOS-MIN) |
| 상태/패턴 | MV + `@Observable` (D-ARCH) |
| 동시성 | async/await, 초기 완화→점진 strict (D-CONCURRENCY) |
| 네트워킹·디코딩 | URLSession + async/await + Codable |
| 패키지 | SPM (CocoaPods 미사용) |
| 토큰 저장 | Keychain |
| 네비게이션 | NavigationStack + Router |
| 푸시 | FirebaseMessaging(FCM) → APNs |
| 프로젝트 생성 | XcodeGen `project.yml` (D-PROJGEN) |
| 린트·테스트 | SwiftLint(SPM plugin) · swift-snapshot-testing |

## 3. 폴더·레이어 구조 (의존 방향: 위→아래만)
```
App/        진입점, AppDelegate(FCM), 라우팅 루트, 환경 조립(DI)
Features/   화면 단위 묶음 (각 feature = View + State(@Observable) + Service 호출)
Shared/     재사용 UI(버튼·4상태 뷰·토큰 적용 컴포넌트), 공용 모델
Core/       네트워킹·인증·Keychain·라우터·DS 토큰·FCM — 횡단 인프라
```
- **경계 규칙(D-BOUNDARY)**: `Features/{A}` 가 `Features/{B}` 를 **직접 import 금지** → `Shared`/`Core` 경유. 상대경로 `../../` 금지. SwiftLint 커스텀 룰로 강제.

## 4. MV + `@Observable` 패턴
- **View**: SwiftUI 뷰. 상태는 `@State`(로컬) / 주입된 `@Observable` 모델 관찰.
- **State(Model)**: `@Observable final class XxxModel` — 화면 상태 + 사용자 액션 메서드(`func load() async`). ViewModel 풀스택 대신 얇게.
- **Service**: `Core` 의 프로토콜(`protocol XxxService`) — 네트워킹 호출. 모델은 서비스 프로토콜에 의존(테스트 시 mock 주입).
- 공유 가변 상태는 `actor` 또는 `@MainActor` 격리.

## 5. 네트워킹 (Core/Network)
- `APIClient`: `func send<T: Decodable>(_ endpoint: Endpoint) async throws -> T`. baseURL = `servers[0]`(Swagger). Bearer 자동 주입.
- **에러 정규화**: 응답 에러 바디는 `error` 또는 `errorCode` 키로 옴(혼재) + `message`(String 또는 String 배열) → 단일 `APIError { code: String, message: String }` 로 흡수. 상태코드(400/401/404/409/500)→도메인 에러 매핑. → API-N
- **페이징 정규화**: Slice(`{hasNextPage, contents}`) / Page(`{page, totalPages, hasNext, contents}`) 두 형태 + 0-base/1-base 혼재 → 공용 `Paged<T>` 로 흡수. → API-N
- 모든 응답 Codable 디코딩 후 사용. 무검증 캐스팅·강제 언래핑 금지. → [[antipatterns]]

## 6. 인증·토큰 (Core/Auth)
- **로그인(D-AUTH-1)**: `/api/v1/oauth/login-url/{provider}` 로 URL 수령 → `ASWebAuthenticationSession` 으로 카카오·네이버·구글 처리 → `/api/v1/oauth/{provider}`(AuthCode, `dest`) 로 `LoginResponse`(access/refresh) 수령. (안드 전용 `/oauth/android*` 미사용.)
- **Sign in with Apple(D-AUTH-2)**: 버튼/플로우 자리만 마련, **백엔드 엔드포인트 도착 전 배선 보류**(열린 항목).
- **토큰**: Keychain 저장. 401 시 `/api/v1/auth/reissue` 로 갱신. **동시 401 대비 단일 비행(single-flight) 갱신 큐** — 갱신 중 요청은 대기 후 재시도. refresh 만료 시 재로그인.
- **토큰 수명**은 백엔드 확인 후 고정(열린 항목) — 추측 금지.

## 7. 동시성 정책
- 네트워킹·로딩은 `async`. UI 갱신은 `@MainActor`. 초기에는 Swift 6 strict concurrency 완화 모드로 시작, 안정화 후 단계적 강화(D-CONCURRENCY).

## 8. 의존성 주입
- 생성자 주입 + SwiftUI `Environment`. 별도 DI 프레임워크 미사용. `App` 루트에서 실제 구현 조립, 프리뷰/테스트는 mock 주입.

## 9. 네비게이션
- `NavigationStack` + 타입드 `Route` 라우터. 딥링크(푸시 `NEW_CONTENT`→유닛)는 라우터 경유. 전체 스킴은 안드 코드 수령 후(열린 항목).

## 10. 영속화
- Keychain(토큰) + UserDefaults(경량 설정). **오프라인 캐싱 없음**(A-5) → SwiftData 미도입.

## 11. 푸시 (Core/Push)
- FirebaseMessaging로 디바이스 토큰 수신 → `/api/v1/fcm-tokens`(deviceId 멱등 등록), 시작 시 `/api/v1/fcm-tokens/exists` 확인. 알림 권한 요청·APNs 연동·딥링크 라우팅. APNs 인증키(.p8)·Firebase 등록은 사람 선행.

## 12. 횡단 정책 요약
- 모든 화면 4상태(Empty/Loading/Error/Data) 구현. 에러는 공용 핸들러→토스트/리트라이. 시각은 DS 토큰만. Dynamic Type·다크모드 대응.

## 13. Step 절차 (권위는 skills/ · hooks/)
- 한 번에 하나(`build-state.json` 체크리스트의 가장 이른 비완료). Step 종료마다 리뷰 패킷 후 정지·승인. 게이트(fast/--full/--with-tests) 통과 전 "완료" 금지. 비가역/외부(배포·TestFlight·서명·시크릿) 사람 위임. → [[hooks]] · [[good-patterns]]

관련: [[decisions]] · [[api-contract]] · [[ui-conventions]] · [[antipatterns]] · [[hooks]]
