import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '문의하기 — 방진복 세탁 견적 및 상담',
  description:
    '워시온 방진복·제전복·무진복 세탁 서비스 견적 및 상담 문의. 전화 010-6722-6744 또는 온라인 문의.',
  alternates: { canonical: 'https://washon.co.kr/contact/' },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-blue-700 text-white py-16 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-black mb-3">문의하기</h1>
        <p className="text-blue-200 text-lg">
          견적·수거 일정·서비스 문의 — 빠르게 답변드립니다
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 연락처 정보 */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <h2 className="text-xl font-black text-gray-900 mb-6">연락처</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-bold text-gray-900">전화 상담</p>
                    <a href="tel:01067226744" className="text-blue-700 text-xl font-black hover:underline">
                      010-6722-6744
                    </a>
                    <p className="text-gray-500 text-sm mt-1">평일 09:00 ~ 18:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">🕐</span>
                  <div>
                    <p className="font-bold text-gray-900">영업시간</p>
                    <p className="text-gray-600 text-sm">평일 09:00 ~ 18:00</p>
                    <p className="text-gray-500 text-sm">토·일·공휴일 휴무</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl border border-blue-200 p-8">
              <h2 className="text-xl font-black text-gray-900 mb-4">문의 전 확인 사항</h2>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  '세탁 의류 종류 (방진복/제전복/무진복/위생복)',
                  '의류 수량 및 사이즈',
                  '희망 수거 지역 및 날짜',
                  '수선·전사 필요 여부',
                  '정기 계약 또는 단건 의뢰',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-blue-600 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 온라인 문의 폼 */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-xl font-black text-gray-900 mb-6">온라인 문의</h2>
            <form
              action="https://formspree.io/f/your-form-id"
              method="POST"
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  회사명 / 성함 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                  placeholder="홍길동 / OO반도체"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  연락처 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                  placeholder="010-0000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  문의 내용 <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 resize-none"
                  placeholder="세탁 의류 종류, 수량, 수거 지역 등을 알려주시면 더 빠른 답변이 가능합니다."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-700 text-white font-black py-4 rounded-xl hover:bg-blue-800 transition-colors text-lg"
              >
                문의 보내기
              </button>
              <p className="text-xs text-gray-400 text-center">
                영업일 기준 1일 이내 회신드립니다
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
