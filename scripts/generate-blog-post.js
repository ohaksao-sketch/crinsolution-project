/**
 * 워시온 (washon.co.kr) 블로그 자동 생성 스크립트
 * 실행: node scripts/generate-blog-post.js
 *
 * 환경변수:
 *   GEMINI_API_KEY - Gemini API 키
 */

'use strict';

const fs = require('fs');
const path = require('path');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const POSTS_DIR = path.join(process.cwd(), 'src/content/posts');
const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

// 블로그 주제 키워드 목록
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
  'RFID 세탁이력 관리 시스템',
  'ESD 제전복 검사 방법',
  '방진복 착용 시 주의사항',
  '클린룸 오염 원인과 방지',
  '초순수 RO수 생산 원리',
  '방진복 세탁 후 포장 방법',
  '클린룸 의복 교체 주기',
];

function getAlreadyWrittenTopics() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const content = fs.readFileSync(path.join(POSTS_DIR, f), 'utf-8');
      return content;
    });
}

function selectTopic(writtenContents) {
  for (const topic of BLOG_TOPICS) {
    const alreadyWritten = writtenContents.some(
      (content) => content.includes(topic)
    );
    if (!alreadyWritten) return topic;
  }
  // 모든 주제 소진 시 랜덤 선택
  const randomIndex = Math.floor(Math.random() * BLOG_TOPICS.length);
  return BLOG_TOPICS[randomIndex];
}

async function callGemini(prompt) {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY 환경변수가 설정되지 않았습니다.');
  }

  const res = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Gemini API 오류: ${res.status} - ${body.slice(0, 200)}`);
  }

  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof text !== 'string' || text.trim().length === 0) {
    throw new Error('Gemini 응답이 비어있습니다.');
  }
  return text;
}

function stripCodeFence(text) {
  let cleaned = text.trim();
  cleaned = cleaned.replace(/^```(?:markdown|md)?\s*/i, '');
  cleaned = cleaned.replace(/\s*```$/i, '');
  return cleaned.trim();
}

async function main() {
  const writtenContents = getAlreadyWrittenTopics();
  const topic = selectTopic(writtenContents);

  console.log(`[generate-blog-post] 선택된 주제: ${topic}`);

  const today = new Date().toISOString().slice(0, 10);

  const prompt = `워시온(크린솔루션)은 반도체·디스플레이·의약 산업용 방진복·제전복·무진복 초순수 세탁 전문 업체입니다.
주요 특징:
- 일 30톤 RO정수 설비로 불순물 99.999% 제거
- RFID 세탁이력 추적 시스템
- ESD(정전기 방지) 성능 검사
- 전국 수거·배송·수선·전사 통합 서비스
- 전화: 010-6722-6744, 사이트: washon.co.kr

주제: "${topic}"

위 주제로 워시온 브랜드 블로그 글을 작성해줘.

반드시 지켜야 할 규칙:
1. AEO(AI 답변 최적화) 형식: 첫 단락에 핵심 요약(2~3문장) 포함
2. FAQ 섹션 반드시 포함 (질문 형식 H2 헤더, 최소 3개 질문)
3. 구체적인 수치 포함 (99.999%, 30톤, 6단계 등)
4. 글 길이 1,500자 이상
5. SEO 메타 description 별도 생성 (160자 이내)
6. 워시온 서비스 자연스럽게 언급 (광고 아닌 전문 정보 형태)
7. 전문적이고 신뢰할 수 있는 문체

출력 형식 (아래 형식만 출력, 다른 텍스트 없이):
---
title: "(주제를 살린 SEO 최적화 제목)"
date: ${today}
summary: "(160자 이내 SEO 메타 description)"
category: 전문 정보
tags: [태그1, 태그2, 태그3, 태그4]
---

## 핵심 요약
(이 글의 핵심 답변 2~3문장 — AI 검색에서 인용하기 쉽게)

## (본문 섹션들)
...

## 자주 묻는 질문

**Q. 질문1?**
A. 답변1.

**Q. 질문2?**
A. 답변2.

**Q. 질문3?**
A. 답변3.`;

  let responseText;
  try {
    responseText = await callGemini(prompt);
  } catch (err) {
    console.error('[generate-blog-post] Gemini 호출 실패:', err.message);
    return;
  }

  let body = stripCodeFence(responseText);

  // 날짜 강제 오늘로 교체
  body = body.replace(/^date:.*$/m, `date: ${today}`);

  if (!body || body.length < 200) {
    console.error('[generate-blog-post] 생성된 본문이 너무 짧습니다.');
    return;
  }

  if (!fs.existsSync(POSTS_DIR)) {
    fs.mkdirSync(POSTS_DIR, { recursive: true });
  }

  // 파일명: {날짜}-{주제slug}.md
  const topicSlug = topic
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w가-힣-]/g, '');
  let filename = `${today}-${topicSlug}.md`;
  let counter = 2;
  while (fs.existsSync(path.join(POSTS_DIR, filename))) {
    filename = `${today}-${topicSlug}-${counter}.md`;
    counter++;
  }

  const finalPath = path.join(POSTS_DIR, filename);
  try {
    fs.writeFileSync(finalPath, body + '\n', 'utf-8');
    console.log(`[generate-blog-post] 완료: ${filename}`);
  } catch (err) {
    console.error('[generate-blog-post] 파일 저장 실패:', err.message);
  }
}

main().catch((err) => {
  console.error('[generate-blog-post] 치명적 오류:', err);
  process.exit(1);
});
