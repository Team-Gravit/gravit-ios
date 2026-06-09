# Phase 0 — 하네스 + Xcode 스캐폴딩 (step-0:SCAFFOLD)

## 산출물
- `project.yml`(XcodeGen): name=Gravit, min iOS 18, 타깃 Gravit/GravitTests, SPM 의존성, SwiftLint plugin, 폴더(App/Core/Shared/Features).
- 폴더 골격 + 진입점(`App/GravitApp.swift`, `AppDelegate`(FCM)), 빈 루트 화면.
- Core 빈 스캐폴드: Network/Auth(Keychain)/Router/DesignSystem(토큰 파일 자리)/Push.
- 게이트/훅 배선 확인(`.claude/settings.json` 작동).

## 완료 기준 (게이트)
- `xcodegen generate` 성공 → `--full` 게이트 green(빈 셸 컴파일).
- `architecture` 리뷰어 PASS(경계·폴더 규칙).

## 사람 승인 + 사람 전용 선행 안내 (§F)
- Apple Developer Program 가입($99) · APNs 인증키(.p8) · Firebase iOS 앱 등록(`GoogleService-Info.plist`) · 소셜 3사 iOS 클라이언트 ID/URL scheme. → 코드/설정 자리만, 실제 키/계정은 사람.

## 멈춤 포인트
- 스킴/번들ID/팀ID 등 사람 결정 필요값은 placeholder + §F 표기, 추측 확정 금지.
