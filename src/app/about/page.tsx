import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: '회사 소개 — 워시온 (크린솔루션)',
  description:
    '워시온(크린솔루션)은 반도체·디스플레이·의약 산업 방진복 초순수 세탁 전문 기업입니다. 일 30톤 RO정수 설비 보유.',
  alternates: { canonical: 'https://washon.co.kr/about/' },
};

const VALUES = [
  {
    num: '01',
    title: '유연성',
    desc: '브랜드나 수량에 관계없이, 고객사의 상황에 맞춘 최적화된 세탁 사이클과 계약 조건을 제안합니다.',
  },
  {
    num: '02',
    title: '데이터 기반 품질',
    desc: '감에 의존하는 세탁이 아닌, RFID 이력과 ESD 검사 수치로 증명되는 정교한 품질 관리를 지향합니다.',
  },
  {
    num: '03',
    title: '전문성',
    desc: '일 30톤 규모의 RO 초순수 정수 설비와 산업용 특수 세탁 장비로 타협 없는 세탁 품질을 구현합니다.',
  },
  {
    num: '04',
    title: '현장 중심',
    desc: '수거부터 수선, 배송까지 이어지는 원스톱 서비스로 고객사 담당자의 업무 부담을 최소화합니다.',
  },
];

const TECH = [
  {
    num: '01',
    title: '일 30톤 RO정수 시스템',
    desc: '역삼투압 방식으로 칼슘·마그네슘·염소·중금속 등 불순물 99.999% 제거. 초순수로만 세탁하여 클린룸 오염을 원천 차단합니다.',
  },
  {
    num: '02',
    title: 'RFID 세탁이력 추적 시스템',
    desc: '방진복 개별 RFID 태그로 세탁 횟수·일자·담당자를 실시간 추적. 교체 시기 자동 알림 및 전체 이력 관리.',
  },
  {
    num: '03',
    title: 'ESD 성능 검사',
    desc: '제전복 세탁 후 KS C IEC 61340-5-1 기준으로 표면저항 측정. 기준 미달 시 즉시 재처리 또는 고객사 통보.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <StructuredData type="LocalBusiness" />

      {/* ===== 히어로 ===== */}
      <section className="relative text-white overflow-hidden min-h-[400px] flex items-center">
        <Image
          src="/images/hero-garment1.png"
          alt="워시온 클린룸 방진복 세탁 현장"
          fill
          className="object-cover object-right"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 py-24">
          <p className="text-cyan-400 text-sm font-bold uppercase tracking-widest mb-4">About Washon</p>
          <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
            회사 소개
          </h1>
          <p className="text-slate-300 text-lg max-w-lg">
            워시온(크린솔루션) — 반도체·디스플레이·의약 산업 방진복 초순수 세탁 전문 기업
          </p>
        </div>
      </section>

      {/* ===== 미션 ===== */}
      <section className="py-24 px-4 bg-slate-950">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-cyan-500 text-sm font-bold uppercase tracking-widest mb-6">Mission</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
            "데이터로 증명하는 청정함, 현장의 혁신이 됩니다"
          </h2>
          <p className="text-slate-300 text-xl leading-relaxed max-w-2xl mx-auto">
            단순히 세탁물을 돌려드리는 것에 그치지 않습니다.<br />
            <span className="text-cyan-400 font-bold">RFID 이력 관리와 ESD 성능 검사</span>를 통해
            고객사의 생산 품질을 데이터로 지원하는 품질 관리 파트너가 되겠습니다.
          </p>
        </div>
      </section>

      {/* ===== 회사 개요 ===== */}
      <section className="py-24 px-4 bg-slate-900 border-y border-slate-800">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <p className="text-cyan-500 text-sm font-bold uppercase tracking-widest mb-3">Company</p>
            <h2 className="text-3xl font-black text-white">회사 개요</h2>
          </div>
          <div className="rounded-2xl border border-slate-700 overflow-hidden">
            {[
              ['상호명', '크린솔루션 (워시온)'],
              ['업종', 'B2B 산업용 특수 세탁 서비스'],
              ['주요 서비스', '방진복·제전복·무진복·위생복 초순수 세탁'],
              ['보유 설비', 'RO정수 시스템 (일 30톤), 전자동 세탁기, 스팀 건조기'],
              ['특화 기술', 'RFID 세탁이력 추적, ESD 성능 검사'],
              ['영업시간', '평일 09:00 ~ 18:00 (토·일·공휴일 휴무)'],
              ['연락처', '010-6722-6744'],
            ].map(([label, value], i) => (
              <div
                key={label}
                className={`flex ${i !== 6 ? 'border-b border-slate-800' : ''}`}
              >
                <div className="py-5 px-7 bg-slate-800/50 font-bold text-slate-400 text-sm w-1/3 flex-shrink-0">
                  {label}
                </div>
                <div className="py-5 px-7 text-white text-sm">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 핵심 가치 ===== */}
      <section className="py-24 px-4 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="text-cyan-500 text-sm font-bold uppercase tracking-widest mb-3">Values</p>
            <h2 className="text-3xl font-black text-white">핵심 가치</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-slate-900/60 backdrop-blur-md border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10 group">
                <span className="text-xs font-black text-slate-600 mb-4 block group-hover:text-cyan-500 transition-colors uppercase">{v.num}</span>
                <h3 className="text-lg font-black text-white mb-3 group-hover:text-cyan-400 transition-colors">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 차별화 기술 ===== */}
      <section className="py-24 px-4 bg-slate-900 border-y border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-cyan-500 text-sm font-bold uppercase tracking-widest mb-3">Technology</p>
              <h2 className="text-3xl font-black text-white mb-10">차별화 기술</h2>
              <div className="space-y-8">
                {TECH.map((t) => (
                  <div key={t.num} className="flex gap-5">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-black text-cyan-400">{t.num}</span>
                    </div>
                    <div>
                      <h3 className="font-black text-white mb-2">{t.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="relative rounded-2xl overflow-hidden h-56">
                <Image
                  src="/images/img-crystal.png"
                  alt="초순수 RO수 세탁 시스템"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <p className="text-white font-black text-sm">초순수 RO수 세탁</p>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden h-56">
                <Image
                  src="/images/img-closeup.png"
                  alt="품질 검수 현장"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <p className="text-white font-black text-sm">선별 품질 검수</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 px-4 bg-slate-950 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-cyan-500 text-sm font-bold uppercase tracking-widest mb-6">Partnership</p>
          <h2 className="text-3xl font-black mb-4">파트너십 문의</h2>
          <p className="text-slate-400 mb-10">장기 계약 고객사에게는 전담 관리와 최적화된 서비스를 제공합니다.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:01067226744"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-black px-8 py-4 rounded-xl transition-colors shadow-lg shadow-cyan-500/20"
            >
              010-6722-6744 전화 상담
            </a>
            <Link
              href="/contact/"
              className="border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              온라인 문의
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
