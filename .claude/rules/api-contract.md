# 규칙 — API 계약 준수

> 계약 권위는 `spec/api/openapi.json`(Swagger). 갭·정규화는 `spec/ios-api-notes.md`(API-N). 이 파일은 **준수 규칙만**.

## 필수
- 모든 응답은 **Codable 디코딩 후 사용**. 무검증 캐스팅·강제 언래핑 금지.
- 스펙에 **없는 엔드포인트/필드/쿼리/enum 을 만들지 않는다.** 불명확하면 멈춰 질문(🙋🏻).
- enum 은 스펙 값만. 상태코드(200/201/202/204/400/401/404/409/500) 의미대로 처리.
- **에러 정규화**: `error`/`errorCode` 키 혼재 + `message` 문자열/배열 혼재 → 단일 `APIError{code,message}`. (Core 레이어, API-N §3)
- **페이징 정규화**: Slice/Page + 0/1-base 혼재 → 공용 `Paged<T>`. base 는 엔드포인트별 주석. (API-N §4)
- **콘텐츠 타입**: `cs-notes` 는 `text/markdown`(문자열) — 디코딩 분기. (API-N §5)

## 인증 (API-N §2)
- Bearer 자동 주입. 로그인은 AuthCode 경로(`oauth/login-url`→`oauth/{provider}`, D-AUTH-1). 안드 전용 `/oauth/android*` 미사용.
- 401 → `/auth/reissue` **single-flight 갱신 큐**. refresh 만료 → 재로그인.
- **토큰 수명은 추측 금지** — 백엔드 확인 후 `decisions` 갱신.

## 스코프
- `/api/v1/admin/**`·`/api/v1/test/**` **사용 금지**. 사용자 앱 엔드포인트만(API-N §7 인벤토리).

## datetime
- 전송/파싱 형식은 **openapi.json 기준**으로 고정(ISO 8601 가정 시에도 스펙·실응답으로 확인). 추측 금지.

관련: [[source-of-truth]] · [[decisions]] · API-N(`spec/ios-api-notes.md`)
