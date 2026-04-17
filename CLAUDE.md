# washon.co.kr 프로젝트 — Claude Code 작업 지침

@AGENTS.md

## 모델 사용 기준

현재 모델: **Sonnet 4.6** (기본)

아래 상황에서는 반드시 사용자에게 먼저 알리고 더 강력한 모델을 요청할 것:

### Opus 4.6 요청 기준
다음 중 하나라도 해당하면 "이 작업은 Opus 모델이 필요합니다. /model 로 변경해주세요" 라고 먼저 말할 것:
- 프로젝트 전체 구조를 한꺼번에 설계·리팩토링할 때
- 복잡한 버그로 여러 파일을 동시에 추론해야 할 때
- 에이전트 여러 개를 동시에 조율하는 복잡한 자동화 설계 시
- 코드 품질 리뷰나 보안 감사가 필요할 때

### Sonnet 1M context 요청 기준
다음 중 하나라도 해당하면 "컨텍스트가 부족할 수 있습니다. Sonnet 1M으로 변경해주세요" 라고 먼저 말할 것:
- 한 번에 읽어야 할 파일이 20개 이상일 때
- 매우 긴 로그나 데이터 파일 전체를 분석해야 할 때

## 프로젝트 개요

- **사이트**: https://washon.co.kr
- **회사명**: 크린솔루션 (워시온)
- **업종**: B2B 산업용 특수 세탁 서비스 (방진복·제전복·무진복 초순수 세탁)
- **스택**: Next.js (App Router) + TypeScript + Tailwind CSS + Cloudflare Pages
- **목표**: SEO·AEO·GEO 최적화 + AI 자동 블로그 + 관리자 에디터 구축

---

## 참고 — 이미 구현된 유사 프로젝트

`/Users/kim/my-seongnam-site` — 경기북부 지역정보 사이트 (Next.js)

아래 기능들이 완성되어 있으니 구조·코드를 반드시 참고할 것:

- **Gemini AI 블로그 자동 생성** (`scripts/generate-blog-post.js`)
- **GitHub Actions 매일 자동 실행** (`.github/workflows/deploy.yml`)
- **Cloudflare Pages 자동 배포**
- **Next.js 정적 블로그** (Markdown 기반, `src/content/posts/`)
- **날짜 기준 최신글 상단 정렬** (`src/lib/posts.ts`)
- **메인 페이지 카드 → 블로그 글 직접 링크** (`src/app/page.tsx`)

---

## 기술 스택

| 항목 | 선택 | 이유 |
|---|---|---|
| 프레임워크 | Next.js 16 (App Router) | SEO·속도·정적 출력 최적 |
| 언어 | TypeScript | 타입 안정성 |
| 스타일 | Tailwind CSS v4 | 빠른 UI 개발 |
| 블로그 | Markdown + gray-matter | 심플하고 빠름 |
| 배포 | Cloudflare Pages | 무료·빠른 CDN |
| 자동화 | GitHub Actions | 매일 자동 실행 |
| AI | Gemini 2.5 Flash | 블로그 자동 생성 |
| 관리자 | Next.js /admin 페이지 | 직접 글 작성 UI |

---

## 프로젝트 구조

```
washon-site/
├── src/
│   ├── app/
│   │   ├── page.tsx              # 랜딩 페이지 (홈)
│   │   ├── layout.tsx            # 공통 레이아웃 + SEO 메타
│   │   ├── blog/
│   │   │   ├── page.tsx          # 블로그 목록
│   │   │   └── [slug]/page.tsx   # 블로그 상세
│   │   ├── services/
│   │   │   └── page.tsx          # 서비스 소개
│   │   ├── about/
│   │   │   └── page.tsx          # 회사 소개
│   │   ├── contact/
│   │   │   └── page.tsx          # 문의하기
│   │   └── admin/
│   │       └── page.tsx          # 관리자 글 작성 에디터
│   ├── content/
│   │   └── posts/                # 블로그 Markdown 파일
│   ├── lib/
│   │   ├── posts.ts              # 블로그 파싱 유틸
│   │   └── seo.ts                # SEO 메타 생성 유틸
│   └── components/
│       ├── StructuredData.tsx    # JSON-LD 구조화 데이터
│       ├── FAQ.tsx               # FAQ 컴포넌트 (AEO용)
│       └── RelatedPosts.tsx      # 내부 링크 자동화
├── public/
│   ├── robots.txt
│   └── sitemap.xml               # 빌드 시 자동 생성
├── scripts/
│   ├── generate-blog-post.js     # Gemini 블로그 자동 생성
│   └── generate-sitemap.js       # sitemap 자동 생성
├── .github/workflows/
│   └── deploy.yml                # 자동화 워크플로우
└── next.config.ts
```

---

## 구현할 기능 목록 (우선순위 순)

### 1단계 — 사이트 기본 구축

#### 랜딩 페이지 구성
현재 WordPress 사이트(washon.co.kr) 내용 기반으로 재구성:
- **Hero 섹션**: "순수한 물로 세탁하다 — 초순수 RO수 세탁 전문"
- **서비스 섹션**: 방진복 / 제전복 / 무진복 / 위생복 4대 카테고리
- **차별화 포인트**: 일 30톤 RO정수 설비, 불순물 99.999% 제거
- **프로세스 섹션**: 주문접수 → 수거 → 세탁 → 수선/전사 → 포장 → 배송
- **장비 소개**: 전자동 세탁기, 스팀 건조기
- **FAQ 섹션**: AEO 최적화 형식으로
- **CTA**: 010-6722-6744, 문의 폼

---

### 2단계 — SEO 기본 세팅

#### 메타 태그 (layout.tsx)
```tsx
export const metadata = {
  title: {
    default: '초순수 세탁 | 방진복·제전복 세탁 전문 - 워시온',
    template: '%s | 워시온'
  },
  description: '반도체 산업용 방진복 초순수 세탁 전문. 일 30톤 RO정수 설비로 불순물 99.999% 제거. 수거·배송·수선·전사 통합 서비스.',
  keywords: ['방진복세탁', '제전복세탁', '무진복세탁', '초순수세탁', 'RO수세탁'],
  openGraph: { ... },
}
```

#### sitemap.xml 자동 생성
- `src/app/sitemap.ts` — Next.js 내장 sitemap 생성
- 블로그 글 추가될 때마다 자동 반영

#### robots.txt
```
User-agent: *
Allow: /
Sitemap: https://washon.co.kr/sitemap.xml
```

#### Google Search Console + Analytics
- Search Console 인증 메타태그 삽입
- GA4 스크립트 추가

---

### 3단계 — 구조화 데이터 (JSON-LD)

각 페이지에 맞는 스키마 자동 삽입:

#### 홈 페이지
```json
{
  "@type": "LocalBusiness",
  "name": "워시온(크린솔루션)",
  "serviceType": ["방진복세탁", "제전복세탁", "무진복세탁"],
  "telephone": "010-6722-6744",
  "openingHours": "Mo-Fr 09:00-17:00"
}
```

#### 블로그 글
```json
{
  "@type": "Article",
  "headline": "글 제목",
  "author": { "@type": "Organization", "name": "워시온" },
  "datePublished": "날짜"
}
```

#### FAQ 섹션
```json
{
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "질문", "acceptedAnswer": { "text": "답변" } }
  ]
}
```

---

### 4단계 — AEO (Answer Engine Optimization)

**AEO란?** ChatGPT, Claude, Perplexity 등 AI 어시스턴트가 질문에 답할 때 워시온을 인용하도록 최적화.

#### 블로그 글 구조 (AEO 최적화)
```markdown
## 핵심 요약
(2~3문장으로 글 전체 답변 — AI가 인용하기 쉽게)

## 본문
...

## 자주 묻는 질문 (FAQ)
**Q. 질문?**
A. 명확한 답변.
```

#### AEO 콘텐츠 주제 예시
- "방진복 세탁 주기는 얼마나 되나요?"
- "초순수(RO수) 세탁과 일반 세탁의 차이점"
- "반도체 클린룸용 방진복 올바른 관리 방법"
- "무진복 세탁 시 주의해야 할 점"
- "제전복이란 무엇인가요?"

#### FAQ 컴포넌트
- 아코디언 UI + FAQPage JSON-LD 자동 삽입
- 모든 페이지에 재사용 가능하도록 컴포넌트화

---

### 5단계 — GEO (Generative Engine Optimization)

**GEO란?** Google SGE(AI 개요), Bing Chat, Perplexity 등 AI 검색 결과에 노출되도록 최적화.

#### GEO 전략
- **Entity 명확화**: 워시온 = 크린솔루션 = 초순수세탁 전문 업체 → 모든 페이지에서 일관되게 언급
- **구체적 수치 포함**: "일 30톤 처리", "불순물 99.999% 제거", "6단계 세탁 프로세스"
- **권위 신호**: 고객사 로고, 인증서, 산업안전보건공단 기준 인용
- **E-E-A-T 강화**: 전문성·경험·권위·신뢰 — 작성자 정보, 업력 표시
- **콘텐츠 깊이**: 블로그 글 1500자 이상
- **내부 링크 자동화**: 관련 글끼리 자동 연결 (`RelatedPosts` 컴포넌트)
- **외부 권위 링크**: 산업안전보건공단, 식약처 등 공식 출처 인용

---

### 6단계 — AI 자동 블로그 시스템

경기북부 사이트의 자동화 구조를 그대로 적용.

#### generate-blog-post.js 핵심 규칙
1. 주제 키워드 목록에서 미작성 주제 선택
2. Gemini API로 1500자 이상 블로그 글 생성
3. AEO 형식 강제: 핵심 요약 + FAQ 섹션 포함
4. SEO 메타 description (160자) 별도 생성
5. 오늘 날짜로 frontmatter date 설정
6. `{date}-{keyword}.md` 파일명으로 저장

#### 블로그 주제 키워드 목록
```js
const BLOG_TOPICS = [
  '방진복 세탁 방법',
  '제전복 관리 요령',
  '무진복 세탁 주기',
  '초순수 세탁 원리',
  'RO수 정수 방식',
  '반도체 클린룸 방진복 관리',
  '의료용 무진복 세탁',
  '산업용 세탁 서비스 선택 기준',
  '방진복 수명 연장 방법',
  '클린룸 의복 오염 방지',
  '방진복 소재별 세탁법',
  '제전복 정전기 방지 원리',
  '산업용 세탁과 일반 세탁 차이',
];
```

#### GitHub Actions 워크플로우
```yaml
on:
  schedule:
    - cron: '0 22 * * *'  # 매일 한국시간 07:00
  workflow_dispatch:

steps:
  - 블로그 글 생성 (generate-blog-post.js)
  - sitemap 재생성 (generate-sitemap.js)
  - git commit & push
  - npm run build
  - Cloudflare Pages 배포
```

---

### 7단계 — 관리자 에디터 (/admin)

비개발자(사장님)도 직접 글을 쓸 수 있는 관리자 페이지.

#### 기능
- 간단한 비밀번호 인증 (환경변수로 설정)
- Markdown 에디터 (실시간 미리보기)
- 제목, 본문, 태그, summary 입력
- 저장 버튼 → GitHub API로 .md 파일 커밋 → 자동 배포 트리거

#### 기술
- `@uiw/react-md-editor` 또는 `react-simplemde-editor`
- GitHub REST API (`POST /repos/.../contents/...`)로 파일 직접 커밋
- Cloudflare Pages가 push 감지 → 자동 빌드

---

## 환경변수

```
GEMINI_API_KEY=여기에입력
ADMIN_PASSWORD=관리자_비밀번호
GITHUB_TOKEN=깃헙_토큰 (관리자 에디터용)
NEXT_PUBLIC_GA_ID=구글애널리틱스_ID
NEXT_PUBLIC_ADSENSE_ID=애드센스_ID (선택)
```

---

## SEO / AEO / GEO 체크리스트

### SEO
- [ ] Title 태그 키워드 포함
- [ ] Meta Description 최적화 (160자)
- [ ] sitemap.xml 자동 생성 + Search Console 제출
- [ ] robots.txt 설정
- [ ] Open Graph 태그
- [ ] Canonical URL
- [ ] Core Web Vitals 90점 이상
- [ ] 이미지 WebP + alt 태그

### 구조화 데이터
- [ ] LocalBusiness 스키마
- [ ] Article 스키마 (블로그)
- [ ] FAQPage 스키마
- [ ] BreadcrumbList 스키마
- [ ] Service 스키마

### AEO
- [ ] 각 블로그 글 첫 단락에 핵심 요약
- [ ] FAQ 섹션 모든 글에 포함
- [ ] 질문 형식 H2 헤더 사용
- [ ] FAQPage JSON-LD 적용
- [ ] 권위 있는 외부 링크 포함

### GEO
- [ ] Entity 일관성 (회사명·서비스명 통일)
- [ ] 구체적 수치/데이터 포함
- [ ] E-E-A-T 신호 (작성자, 전문성, 업력)
- [ ] 블로그 글 1500자 이상
- [ ] 내부 링크 체계화 (RelatedPosts 컴포넌트)
- [ ] 외부 권위 링크 (공식 기관)

---

## 개발 환경

```bash
# 개발 서버 실행
export PATH="$HOME/nodejs/bin:$PATH"
npm run dev
# http://localhost:3000

# 빌드
npm run build

# Cloudflare Pages 배포
npx wrangler pages deploy out --project-name=washon
```

---

## 참고 링크

- 경기북부 참고 프로젝트: `/Users/kim/my-seongnam-site`
- Cloudflare Pages 대시보드: https://dash.cloudflare.com
- Google Search Console: https://search.google.com/search-console
- PageSpeed Insights: https://pagespeed.web.dev/
- Schema.org 문서: https://schema.org/
