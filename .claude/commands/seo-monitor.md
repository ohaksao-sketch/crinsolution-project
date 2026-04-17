# SEO 모니터링 에이전트

사이트의 SEO 상태를 점검하고 이상을 감지합니다.

## 사용법
`/seo-monitor`

## 작업 지시

washon.co.kr 사이트의 SEO 상태를 점검하라.

**수행 작업:**

1. **sitemap 점검**
   - `https://washon.co.kr/sitemap.xml` WebFetch
   - 모든 페이지 포함 여부
   - 최근 블로그 글 반영 여부

2. **주요 페이지 메타태그 확인**
   - `https://washon.co.kr/` WebFetch → title, description 확인
   - `https://washon.co.kr/services/` 확인
   - `https://washon.co.kr/blog/` 확인

3. **구조화 데이터 확인**
   - 홈페이지 JSON-LD 존재 여부
   - LocalBusiness 스키마 정확성

4. **블로그 현황**
   - `src/content/posts/` 디렉토리 글 수 확인
   - 최근 7일 내 새 글 있는지 확인

5. **로컬 코드 SEO 체크리스트**
   - layout.tsx 메타태그 완성도
   - 각 페이지 canonical URL 설정 여부

**출력:**
```
📊 워시온 SEO 주간 리포트 - YYYY-MM-DD

✅ 정상 항목
❌ 문제 항목 (개선 필요)
⚠️ 주의 항목

📝 이번 주 발행 글: N개
🎯 개선 권장 사항
```

$ARGUMENTS
