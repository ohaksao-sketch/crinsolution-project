# SEO 기초 세팅 에이전트

새 사이트의 SEO 기초를 자동으로 구성합니다.

## 사용법
`/seo-setup 사이트명: OO / URL: https://... / 키워드: OO, OO / 전화: 010-XXXX-XXXX`

## 작업 지시

현재 프로젝트의 Next.js 파일들을 읽고 SEO 기초 세팅을 완료하라.

**수행 작업:**

1. **layout.tsx 메타태그 최적화**
   - title (기본값 + template)
   - description (160자 이내, 핵심 키워드 포함)
   - keywords 배열
   - OpenGraph (title, description, url, siteName, locale)
   - Twitter Card
   - robots (index, follow)
   - alternates.canonical

2. **각 페이지 generateMetadata 점검**
   - 홈, 서비스, 회사소개, 블로그, 문의 페이지
   - 각 페이지 고유 title/description 확인

3. **구조화 데이터 확인**
   - LocalBusiness JSON-LD (layout.tsx)
   - Article JSON-LD (블로그 상세)
   - FAQPage JSON-LD (FAQ 컴포넌트)

4. **sitemap.ts 확인**
   - 모든 정적 페이지 포함 여부
   - 블로그 글 동적 추가 여부

5. **robots.ts 확인**
   - Allow / Sitemap URL 설정

6. **빠진 것 목록화** → 수정 실행

$ARGUMENTS
