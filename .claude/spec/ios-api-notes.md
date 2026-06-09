# API-N — API 계약 갭 · 충돌 해소 · 정규화 (SoT)

> 계약 자체의 권위는 `spec/api/openapi.json`(Swagger 스냅샷). 이 문서는 **iOS 관점의 갭·결정·정규화 규칙**과 **사용자 앱 엔드포인트 인벤토리**만 고정한다. 필드 레벨 모델링은 vendored openapi.json 에서 한다.

## 1. 스코프
- 사용자 앱(end-user) 엔드포인트만 사용. **`/api/v1/admin/**` 전부 제외.** `/api/v1/test/**`(QA 치트) 도 제외.
- 전역 보안: `BearerAuth`(JWT). 다수 엔드포인트 "🔐 Jwt 필요".

## 2. 인증 플로우 (D-AUTH-1 / G1)
- 사용 경로(iOS): `GET /api/v1/oauth/login-url/{provider}` → `ASWebAuthenticationSession` → `POST /api/v1/oauth/{provider}`(body=AuthCode, query `dest`=local/dev/prod) → `LoginResponse`(access/refresh).
- **미사용**: `POST /api/v1/oauth/android`(IdToken, google·kakao), `POST /api/v1/oauth/android/naver` — audience 가 안드 기준. iOS 는 AuthCode 경로.
- 재발급: `POST /api/v1/auth/reissue`(RefreshTokenRequest→ReissueResponse). refresh 만료 시 재로그인.
- **갭**: Apple provider 없음 → Sign in with Apple(D-AUTH-2)은 백엔드 신규 엔드포인트 의존(열린 항목).
- **갭**: access/refresh **토큰 수명** 미명시 → 백엔드 확인 후 `decisions` 갱신(추측 금지).

## 3. 에러 envelope 정규화
- 표준: `ErrorResponse { error|errorCode: String, message: String|String[] }`(예: `USER_4041`, `GLOBAL_4001`, `AUTH_4002`, `AUTH_4007`, `FRIEND_4091` …).
- **혼재 주의**: 대부분 `error` 키지만 `cs-notes` 일부 예시는 `errorCode` 키 사용. `message` 도 문자열/배열 혼재. → 네트워킹 레이어에서 **단일 `APIError{code,message}`** 로 흡수.
- 상태코드: 200/201/202/204 성공, 400 검증, 401 인증, 404 미존재, 409 충돌(중복 팔로우·승급 완료 등), 500 서버.

## 4. 페이징 정규화
- **Slice** 형: `{ hasNextPage: Bool, contents: [...] }` (피드·검색·팔로워/팔로잉 등).
- **Page** 형: `{ page, totalPages, hasNext, contents }` (공지 요약 등).
- **base 혼재 주의**: 다수 0-base(`page` 기본 0), 그러나 `GET /notice/summaries/{page}` 는 설명에 "0-based"와 "1부터 시작"이 **상충 기재** → 백엔드 확인 필요. 공용 `Paged<T>` 로 흡수하되 base 는 엔드포인트별 주석.

## 5. 콘텐츠 타입 특이사항
- `GET /api/v1/cs-notes/{unitId}` → **`text/markdown`**(개념노트 본문, 문자열). 디코딩 분기 필요.
- 다수 성공 응답 content-type 이 `*/*` 로 표기 → Accept 처리 유의.

## 6. 푸시·딥링크
- `POST /api/v1/fcm-tokens`(멱등, deviceId 기준 등록/갱신·소유자 이전), `GET /api/v1/fcm-tokens/exists?deviceId=`.
- 푸시 종류: `NEW_CONTENT`(FCM data `targetId`=unitId → **유닛 딥링크 확인**), `INACTIVITY`, `DAILY_INCOMPLETE`, `CONSECUTIVE_LEARNING_WARNING`. (발송 트리거는 서버; 테스트 발송은 `/test/**` = 제외.)
- 딥링크 전체 스킴은 안드 코드 수령 후(열린 항목).

## 7. 사용자 앱 엔드포인트 인벤토리 (화면 매핑용 — Swagger 근거)
> SC 작성 시 화면→엔드포인트 매핑의 출발점. 필드는 openapi.json 참조.

- **인증/계정**: `GET/PATCH /users`, `PATCH /users/restore`, `POST /users/onboarding`, `POST /users/deletion/request`·`/confirm`, `oauth/login-url/{provider}`, `oauth/{provider}`, `auth/reissue`, `GET /version`.
- **홈/마이페이지**: `GET /users/main-page`, `GET /users/my-page`, `GET /my-pages/summaries`·`/learning`·`/learning/history`·`/banners`.
- **학습**: `GET /chapters`, `GET /units/{chapterId}`, `GET /lessons/{unitId}`, `GET /problems/{lessonId}`, `POST /lessons/results`, `POST /problems/results`, `GET /cs-notes/{unitId}`, `GET /wrong-answered-notes/{unitId}`, `GET /bookmarks/{unitId}`, `POST /bookmarks`, `DELETE /bookmarks`.
- **소셜/친구**: `GET /social/recommend`, `GET /social/feed`, `POST /social/follow/{userId}`, `POST /social/feed/{feedId}/congratulate`, `GET /friends/search`, `GET /friends/following`·`/follower`·`/count`, `POST /friends/following/{followeeId}`, `POST /friends/unfollowing/{followeeId}`, `POST /friends/reject-following/{followerId}`.
- **리그/랭킹**: `GET /league/home`, `GET /league/{leagueId}`, `GET /ranking/me`, `GET /ranking/user-leagues/page/{pageNum}`, `GET /ranking/leagues/{leagueId}/page/{pageNum}`, `GET /league-history/me`·`/{userId}`.
- **공지/신고**: `GET /notice/{noticeId}`, `GET /notice/summaries/{page}`, `POST /reports`.
- **푸시**: `POST /fcm-tokens`, `GET /fcm-tokens/exists`.

> ⚠️ 위 목록은 fetch 시점 스냅샷이다. 실제 권위는 vendored `openapi.json`. 신규/변경 발견 시 그 파일 기준으로 SC 갱신.
