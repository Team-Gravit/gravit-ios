# Step 4 — PUSH + 딥링크 (step-10:PUSH_DEEPLINK)

## 산출물
- 알림 권한 요청, APNs 등록 → FCM 토큰 → `POST /fcm-tokens`(멱등), 시작 시 `exists` 확인.
- 푸시 수신 → 라우팅: `NEW_CONTENT`(data `targetId`=unitId) → **유닛 화면 딥링크**(Router 경유). `INACTIVITY`/`DAILY_INCOMPLETE`/`CONSECUTIVE_LEARNING_WARNING` 대응.
- 포그라운드/백그라운드/콜드스타트 진입 분기.

## 의존 (사람/외부 선행)
- Apple Developer Program · APNs 인증키(.p8) · Firebase iOS 등록(`GoogleService-Info.plist`). 코드/설정 자리만, 키/등록은 사람.

## 열린 항목
- **딥링크 전체 스킴**은 안드 최신 코드 수령 후 확정. 그 전엔 유닛 딥링크만(서버 확인분).

## 완료 기준
- `--with-tests` green + 리뷰어 PASS. 실디바이스 푸시 검증은 사람(키 등록 후).
