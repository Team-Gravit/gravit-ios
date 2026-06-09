# spec/api/ — OpenAPI 스냅샷 (외부 권위, 사람이 투입)

이 폴더의 `openapi.json` 은 **API 계약의 최종 권위**다. 자동 생성·추측으로 만들지 않는다(멈춤 규칙). 아래처럼 **실제 스펙을 받아 그대로 투입**한다.

## 투입 방법
1. 사용자 앱 백엔드의 OpenAPI JSON 을 내려받는다:
   ```
   curl -s https://grav-it-dev.inuappcenter.kr/v3/api-docs -o openapi.json
   ```
   (또는 swagger-ui 우상단의 스펙 URL에서 JSON 다운로드.)
2. 이 파일(`.claude/spec/api/openapi.json`)로 저장. **읽기전용**(PreToolUse 훅이 `spec/` 쓰기 차단).
3. 갱신(백엔드 변경 시)도 동일하게 새 스냅샷으로 교체하고, `API-N` 의 인벤토리/정규화 노트를 재확인.

## 주의
- `prod` 환경 스펙이 따로 있으면 dest 정책(`local/dev/prod`)에 맞춰 별도 보관 가능.
- 필드 레벨(`components/schemas`)까지 포함된 **전체 JSON** 을 받는다(요약본 금지).
