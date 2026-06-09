# Step 3+ — 화면 구현 (공통 절차)

ONBOARDING/MAIN/LEARNING/MYPAGE/SOCIAL/LEAGUE/NOTICE 등 화면 항목은 모두 이 절차를 따른다 → **`implement-one-screen` 스킬**.

## 순서
1. SC 에서 동작/IA/상태전이/검증 읽기(비면 멈춤 🙋🏻).
2. Figma 인테이크(없으면 DS/토큰 자체 보완, §C 표기).
3. 화면→엔드포인트 매핑(API-N §7, 필드는 openapi.json).
4. `Features/{Screen}`: View + `@Observable` Model + Service(프로토콜). 4상태·DS 토큰·Dynamic Type·다크모드.
5. `--with-tests`(스냅샷 포함) green + 리뷰어 3종 PASS.
6. 리뷰 패킷 → 정지 → 승인.

## LEARNING(step-5) 주의
- 챕터→유닛→레슨→문제→결과저장은 **여러 화면**이다. 한 번에 하나로 하위 항목 전개:
  CHAPTER_LIST → UNIT_LIST(`/units/{chapterId}`) → LESSON_LIST(`/lessons/{unitId}`) → PROBLEM_SOLVE(`/problems/{lessonId}` + `POST /problems/results`,`/lessons/results`) → CS_NOTE(`/cs-notes/{unitId}`, text/markdown) → WRONG_NOTE → BOOKMARK.

## 계정삭제(step-9) 주의
- `/users/deletion/request`→`/confirm`(메일 링크). **인앱에서 삭제를 개시**하는 UX 필수(App Store). 메일 확인 단계 안내.
