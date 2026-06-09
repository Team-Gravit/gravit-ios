# 규칙 — UI 컨벤션 (HIG · 토큰 · 공통 패턴)

> 시각의 권위는 `DS-iOS-*`(토큰·화면 시각). 이 파일은 **명명·사용 규칙과 HIG invariant**만. raw 값/새 토큰 임의 추가 금지(token-lint 차단).

## 1. DS 토큰 체계 (값은 DS-iOS, Figma 수령 후)
- **Color / Spacing / Typography / Radius** 토큰만 사용. `Color.dsXxx`, `Spacing.md`, `Font.dsBody` 등 토큰 API 경유.
- raw hex·매직 px 금지. Figma 에만 있고 토큰에 없으면 **가장 가까운 토큰**, 새 토큰은 사용자 결정으로만 추가.

## 2. HIG invariant (웹과 반전 — 필수)
- **Dynamic Type 지원**: 고정 폰트 크기 금지, 시스템 텍스트 스타일/스케일 대응.
- **다크모드 지원**: 시맨틱 컬러 토큰(라이트/다크 쌍). 하드코딩 색 금지.
- **적응형 레이아웃**: 다양한 iPhone 폭/노치/SafeArea 대응. (웹의 "1280 단일폭·반응형 금지"는 **버림**.)
- **접근성**: VoiceOver 레이블, 대비 확보, 최소 탭 타깃 44×44pt.

## 3. 컴포넌트 원칙
- SwiftUI 표준 우선. 커스텀은 `Shared` 에서 토큰 경유 확장으로만.
- 아이콘 **SF Symbols**. 한글 본문 폰트는 DS 토큰(폰트 결정은 DS-iOS).
- 강조색(Primary)은 액션·강조에만(큰 면적 금지). 위험 액션은 destructive 시맨틱 색.

## 4. 네비게이션·상호작용 관례
- `NavigationStack` 기반. **엣지 스와이프 뒤로가기 보존**, 시스템 백 버튼 사용(안드 하단 백버튼 가정 금지).
- 모달: `sheet`/`confirmationDialog`/`alert`. 목록 새로고침: pull-to-refresh.
- 토스트/배너: 공용 컴포넌트, 자동 dismiss.

## 5. 공통 화면 패턴
- 모든 데이터 화면 **4상태**: Empty / Loading(ProgressView·skeleton) / Error(재시도) / Data.
- 페이징 목록: 무한 스크롤 또는 페이지 로드(`Paged<T>` 경유, API-N 정규화).
- 마크다운(CS 개념노트 `text/markdown`)은 전용 렌더러.

## 6. Figma 사용 정책
- 권위·상세는 [[source-of-truth]] §5. 요지: **시각 한정 참조, 값은 토큰 매핑, 동작/데이터/계약은 Figma 무권한.** 사용 여부·자체 보완은 리뷰 패킷 §C 표시.

관련: [[good-patterns]] · [[antipatterns]] · [[decisions]]
