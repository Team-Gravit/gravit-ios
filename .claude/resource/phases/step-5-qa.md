# Step 5 — QA (step-11:QA)

## 범위
- 전 화면 스냅샷(라이트/다크 · 대표 Dynamic Type 크기) 회귀.
- 접근성: VoiceOver 레이블·대비·탭타깃 44pt 점검.
- 4상태 누락·에러 처리·페이징 경계·토큰 위반(token-lint 0) 전수.
- 인증 만료/재발급·로그아웃 흐름, 딥링크 진입 경로.

## 완료 기준
- `--with-tests` green 전수. 리뷰어 3종 PASS. token-lint 0건.

## 배포 전 (사람 전용)
- 아카이브/서명/TestFlight/App Store 업로드는 **사람**. Sign in with Apple 등 4.8·계정삭제 5.1.1(v) 심사 항목 최종 확인.
