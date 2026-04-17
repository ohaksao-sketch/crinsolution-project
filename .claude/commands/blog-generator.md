# 블로그 자동 생성 에이전트

Gemini AI로 SEO·AEO·GEO 최적화 블로그 글을 즉시 생성합니다.

## 사용법
`/blog-generator [주제 (선택사항)]`

## 작업 지시

주제가 입력되면 해당 주제로, 없으면 미작성 주제를 자동 선택하여 블로그 글을 생성하라.

**실행:**
```bash
node scripts/generate-blog-post.js
```

주제를 직접 지정하고 싶으면 scripts/generate-blog-post.js의 selectTopic 함수를 임시로 우회하거나,
아래 BLOG_TOPICS 목록에서 선택하여 프롬프트를 직접 Gemini에 전달하라.

**BLOG_TOPICS:**
- 방진복 세탁 방법
- 제전복 관리 요령
- 무진복 세탁 주기
- 초순수 세탁 원리
- RO수 정수 방식
- 반도체 클린룸 방진복 관리
- RFID 세탁이력 관리 시스템
- ESD 제전복 검사 방법
- 방진복 수명 연장 방법
- 클린룸 의복 오염 방지

**완료 후:**
- 생성된 파일 경로 확인
- AEO 형식 (핵심 요약 + FAQ) 포함 여부 확인
- 글자 수 1,500자 이상 여부 확인

$ARGUMENTS
