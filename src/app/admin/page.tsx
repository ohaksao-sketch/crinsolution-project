'use client';

import { useState } from 'react';

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'washon2024';
const GITHUB_OWNER = process.env.NEXT_PUBLIC_GITHUB_OWNER || '';
const GITHUB_REPO = process.env.NEXT_PUBLIC_GITHUB_REPO || 'washon-site';
const GITHUB_TOKEN = process.env.NEXT_PUBLIC_GITHUB_TOKEN || '';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w가-힣-]/g, '')
    .slice(0, 50);
}

function buildMarkdown(fields: {
  title: string;
  date: string;
  summary: string;
  category: string;
  tags: string;
  body: string;
}): string {
  const tagsArr = fields.tags.split(',').map((t) => t.trim()).filter(Boolean);
  const frontmatter = `---
title: "${fields.title}"
date: ${fields.date}
summary: "${fields.summary}"
category: ${fields.category || '전문 정보'}
tags: [${tagsArr.join(', ')}]
---

${fields.body}`;
  return frontmatter;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [pwError, setPwError] = useState('');

  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [summary, setSummary] = useState('');
  const [category, setCategory] = useState('전문 정보');
  const [tags, setTags] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
    } else {
      setPwError('비밀번호가 올바르지 않습니다.');
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !body) {
      setStatus('❌ 제목과 본문을 입력하세요.');
      return;
    }

    setLoading(true);
    setStatus('저장 중...');

    const slug = `${date}-${slugify(title)}`;
    const content = buildMarkdown({ title, date, summary, category, tags, body });
    const filePath = `src/content/posts/${slug}.md`;
    const encodedContent = btoa(unescape(encodeURIComponent(content)));

    try {
      if (!GITHUB_TOKEN || !GITHUB_OWNER) {
        // 토큰 없으면 로컬 다운로드
        const blob = new Blob([content], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${slug}.md`;
        a.click();
        setStatus('✅ 마크다운 파일 다운로드 완료! src/content/posts/ 폴더에 넣어주세요.');
        setLoading(false);
        return;
      }

      // GitHub API로 직접 커밋
      const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${filePath}`;

      const res = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          Authorization: `token ${GITHUB_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `📝 새 블로그 글: ${title}`,
          content: encodedContent,
        }),
      });

      if (res.ok) {
        setStatus('✅ 게시 완료! GitHub에 커밋되었습니다. 잠시 후 사이트에 반영됩니다.');
        setTitle('');
        setSummary('');
        setTags('');
        setBody('');
      } else {
        const err = await res.json();
        setStatus(`❌ 오류: ${err.message}`);
      }
    } catch (err) {
      setStatus(`❌ 저장 실패: ${err instanceof Error ? err.message : '알 수 없는 오류'}`);
    }

    setLoading(false);
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-10 w-full max-w-sm shadow-lg">
          <h1 className="text-2xl font-black text-gray-900 mb-2 text-center">관리자 로그인</h1>
          <p className="text-gray-500 text-sm text-center mb-8">워시온 블로그 관리자 페이지</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="비밀번호 입력"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
            />
            {pwError && <p className="text-red-500 text-sm">{pwError}</p>}
            <button
              type="submit"
              className="w-full bg-blue-700 text-white font-black py-3 rounded-xl hover:bg-blue-800 transition-colors"
            >
              로그인
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-black text-gray-900">블로그 글 작성</h1>
          <button
            onClick={() => setAuthed(false)}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            로그아웃
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  제목 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                  placeholder="방진복 세탁 방법과 주의사항"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">날짜</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                요약 (meta description, 160자 이내)
              </label>
              <input
                type="text"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                maxLength={160}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                placeholder="이 글의 핵심 내용을 한 줄로 요약..."
              />
              <p className="text-xs text-gray-400 mt-1">{summary.length}/160자</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">카테고리</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                >
                  <option>전문 정보</option>
                  <option>세탁 가이드</option>
                  <option>장비 소개</option>
                  <option>업계 뉴스</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  태그 (쉼표로 구분)
                </label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                  placeholder="방진복세탁, 클린룸, 초순수"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              본문 (Markdown) <span className="text-red-500">*</span>
              <span className="text-xs text-gray-400 ml-2">1,500자 이상 권장</span>
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              rows={20}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-blue-500 resize-none"
              placeholder={`## 핵심 요약\n(2~3문장 요약 — AI 인용 최적화)\n\n## 본문\n...\n\n## 자주 묻는 질문\n**Q. 질문?**\nA. 답변.`}
            />
            <p className="text-xs text-gray-400 mt-1">{body.length.toLocaleString()}자</p>
          </div>

          {status && (
            <div className={`rounded-xl px-6 py-4 text-sm font-medium ${
              status.startsWith('✅')
                ? 'bg-green-50 text-green-700 border border-green-200'
                : status.startsWith('❌')
                ? 'bg-red-50 text-red-700 border border-red-200'
                : 'bg-blue-50 text-blue-700 border border-blue-200'
            }`}>
              {status}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white font-black py-4 rounded-xl hover:bg-blue-800 transition-colors text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '저장 중...' : GITHUB_TOKEN ? '✅ GitHub에 게시' : '📥 마크다운 다운로드'}
          </button>

          {!GITHUB_TOKEN && (
            <p className="text-xs text-gray-400 text-center">
              GitHub 토큰 미설정 시 마크다운 파일을 다운로드하여 src/content/posts/ 폴더에 직접 넣어주세요.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
