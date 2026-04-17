# 성능 점검 에이전트

Core Web Vitals 및 페이지 속도를 점검하고 개선 방법을 제안합니다.

## 사용법
`/performance-checker [URL (기본값: https://washon.co.kr)]`

## 작업 지시

대상 사이트의 성능을 점검하라.

**수행 작업:**

1. **PageSpeed Insights 확인**
   - WebFetch: `https://pagespeed.web.dev/report?url=[URL]`
   - 또는 API: `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=[URL]&strategy=mobile`
   - 모바일 / 데스크톱 점수 확인

2. **코드 레벨 점검** (로컬 파일 분석)
   - 이미지 최적화 여부 (`<Image>` 컴포넌트 사용 여부)
   - 불필요한 외부 스크립트 로드 여부
   - 폰트 로딩 최적화 여부
   - CSS 번들 크기

3. **Next.js 최적화 체크**
   - `output: 'export'` 설정 (정적 생성)
   - `images.unoptimized` 설정 상태
   - `trailingSlash` 설정

**출력:**
```
🚀 성능 점검 결과 — YYYY-MM-DD

📱 모바일 점수: N/100
💻 데스크톱 점수: N/100

✅ 잘 된 것
❌ 개선 필요 (우선순위 순)
💡 코드 수정 제안
```

90점 미만 항목은 즉시 수정 코드 제안까지 포함하라.

$ARGUMENTS
