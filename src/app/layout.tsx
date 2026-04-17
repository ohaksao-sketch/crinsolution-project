import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import './globals.css';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: {
    default: '수건·이불 위생 세탁 전문 — 크린솔루션',
    template: '%s | 크린솔루션',
  },
  description:
    '헬스장·미용실·연수원 수건·이불 전문 세탁. 고온 살균·당일 납기·전국 수거배송. B2B 정기 계약 전문.',
  keywords: ['수건세탁', '이불세탁', '헬스장세탁', '미용실수건세탁', '연수원이불세탁', '위생세탁', '크린솔루션'],
  openGraph: {
    title: '수건·이불 위생 세탁 전문 — 크린솔루션',
    description: '헬스장·미용실·연수원 수건·이불 전문 세탁. 고온 살균·당일 납기·전국 수거배송.',
    url: 'https://crinsolution.co.kr',
    siteName: '크린솔루션',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '수건·이불 위생 세탁 전문 — 크린솔루션',
    description: '헬스장·미용실·연수원 수건·이불 전문 세탁. 고온 살균·당일 납기·전국 수거배송.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://crinsolution.co.kr',
  },
};

const NAV_LINKS = [
  { href: '/', label: '홈' },
  { href: '/services/', label: '서비스' },
  { href: '/about/', label: '회사소개' },
  { href: '/blog/', label: '블로그' },
  { href: '/contact/', label: '문의하기' },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="h-full scroll-smooth">
      <head>
        <StructuredData type="LocalBusiness" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900 antialiased">
        {/* 상단 안내 바 */}
        <div className="bg-cyan-600 text-white text-center py-2 px-4 text-sm font-medium">
          수건·이불 위생 세탁 전문 상담 — <a href="tel:01067226744" className="underline font-bold">010-6722-6744</a>
        </div>

        {/* 네비게이션 */}
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-black text-slate-900 tracking-tight">크린<span className="text-cyan-600">솔루션</span></span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-gray-600 hover:text-cyan-600 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <a
              href="tel:01067226744"
              className="bg-cyan-600 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-cyan-700 transition-colors"
            >
              무료 상담
            </a>
          </div>
        </nav>

        {/* 메인 콘텐츠 */}
        <main className="flex-grow">{children}</main>

        {/* 푸터 */}
        <footer className="bg-slate-950 border-t border-slate-800 text-slate-500 py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
              <div>
                <div className="text-2xl font-black text-white mb-3">
                  크린<span className="text-cyan-400">솔루션</span>
                </div>
                <p className="text-sm leading-relaxed">
                  헬스장·미용실·연수원 전문<br />
                  수건·이불·유니폼<br />
                  위생 세탁 서비스
                </p>
              </div>
              <div>
                <h4 className="text-slate-300 font-bold mb-4">서비스</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/services/" className="hover:text-white transition-colors">수건 정기 세탁</Link></li>
                  <li><Link href="/services/" className="hover:text-white transition-colors">이불·린넨 세탁</Link></li>
                  <li><Link href="/services/" className="hover:text-white transition-colors">유니폼·앞치마 세탁</Link></li>
                  <li><Link href="/services/" className="hover:text-white transition-colors">소모품 관리 패키지</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-slate-300 font-bold mb-4">연락처</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="tel:01067226744" className="hover:text-white transition-colors">010-6722-6744</a></li>
                  <li><a href="mailto:clean_st@naver.com" className="hover:text-white transition-colors">clean_st@naver.com</a></li>
                  <li>평일 09:00 ~ 18:00</li>
                  <li><Link href="/contact/" className="hover:text-white transition-colors">문의하기 →</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-8 text-xs space-y-1">
              <p className="text-slate-400">
                상호: 크린솔루션 &nbsp;|&nbsp; 대표: 김옥규 &nbsp;|&nbsp; 사업자등록번호: 412-12-19781
              </p>
              <p className="text-slate-400">
                주소: 경기도 양주시 봉양동 299-1 &nbsp;|&nbsp; 개인정보관리책임자: 김옥규
              </p>
              <p className="text-slate-600 mt-3">© 2025 크린솔루션. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
