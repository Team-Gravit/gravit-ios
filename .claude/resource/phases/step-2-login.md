# Step 2 — LOGIN (step-2:LOGIN, 인증 게이트)

## 산출물
- 소셜 3사(카카오·네이버·구글) **AuthCode 경로**(D-AUTH-1): `oauth/login-url/{provider}` → `ASWebAuthenticationSession` → `oauth/{provider}`(`dest`) → 토큰 Keychain 저장.
- **Sign in with Apple**(D-AUTH-2): 버튼 + ASAuthorization 플로우. **백엔드 엔드포인트 도착 시** 토큰 교환 배선(도착 전엔 자리·비활성 + §F 표기).
- 로그인/로그아웃/자동로그인(토큰 유효성·재발급), 실패·취소 4상태.

## 완료 기준
- `--with-tests` green. 리뷰어 3종 PASS. 스냅샷(로그인 화면 라이트/다크).

## 의존
- Step 1 인증 인프라. Apple/소셜 클라이언트 ID·URL scheme(사람 선행). Apple 엔드포인트(백엔드, 열린 항목).
