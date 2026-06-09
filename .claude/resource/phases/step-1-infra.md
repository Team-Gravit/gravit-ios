# Step 1 — 인프라/횡단 레이어 (step-1:INFRA, 화면 없음)

## 산출물 (Core)
- **Network**: `APIClient`(URLSession+async/await), `Endpoint`, **에러 정규화**(`error`/`errorCode`+message 혼재→`APIError`), **페이징 정규화**(`Paged<T>`), 상태코드 매핑. (API-N §3·§4·§5)
- **Auth**: Keychain 토큰매니저, 401→`/auth/reissue` **single-flight 갱신 큐**, `ASWebAuthenticationSession` OAuth(login-url→oauth/{provider}, D-AUTH-1). Sign in with Apple 버튼/플로우 **자리만**(엔드포인트 도착 전 배선 보류).
- **DesignSystem**: 토큰 골격(Color/Spacing/Typography/Radius) — 값은 DS-iOS(Figma) 수령 후. token-lint.allow 와 동기화.
- **Shared UI**: 4상태 뷰, 기본 버튼/리스트, 토스트.
- **Router**: NavigationStack + 타입드 Route(딥링크 진입 포함).
- **Push**: FCM 등록 스캐폴드(`/fcm-tokens` 멱등, `exists` 확인) — 권한요청/실토큰은 사람 선행 후 동작.

## 완료 기준 (게이트)
- `--full` green. `architecture` 리뷰어 PASS. (presentational 셸, 화면 미구현)

## 멈춤 포인트
- 토큰 수명·딥링크 스킴은 **열린 항목** → 추측 금지, 자리만.
