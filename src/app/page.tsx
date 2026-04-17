import Link from 'next/link';
import type { Metadata } from 'next';
import FAQ from '@/components/FAQ';
import StructuredData from '@/components/StructuredData';
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/FadeIn';
import CountUp from '@/components/CountUp';

export const metadata: Metadata = {
  title: '수건·이불 위생 세탁 전문 — 크린솔루션',
  description:
    '헬스장·미용실·연수원 수건·이불 전문 세탁. 고온 살균·당일 납기·전국 수거배송. B2B 정기 계약 전문.',
  alternates: { canonical: 'https://crinsolution.co.kr/' },
};

const TRUST_METRICS = [
  { label: '당일 납기율', value: '98', unit: '%', desc: '접수 당일 세탁·배송 완료' },
  { label: '살균 온도', value: '85', unit: '°C', desc: '고온 스팀 살균 공정' },
  { label: '세균 제거율', value: '99', unit: '%', desc: '대장균·황색포도상구균 기준' },
  { label: '서비스 지역', value: '전국', unit: '', desc: '수도권 직영 · 전국 협의' },
];

const PAIN_POINTS = [
  {
    title: '세탁 업체가 바뀔 때마다 수건 상태가 들쑥날쑥합니다',
    desc: '매번 다른 품질, 냄새, 변색 — 고객 불만으로 이어집니다. 크린솔루션은 정기 계약으로 매회 동일한 위생 기준을 보장합니다.',
  },
  {
    title: '세탁 납기가 늦어 예비 재고를 너무 많이 쌓아둬야 합니다',
    desc: '재고 비용은 숨은 비용입니다. 당일·익일 납기 시스템으로 최소 재고로도 안정적인 운영이 가능합니다.',
  },
  {
    title: '이불 세탁을 맡길 데가 마땅치 않아 직접 처리하고 있습니다',
    desc: '연수원·숙박시설의 이불은 부피가 크고 처리 시간이 깁니다. 전용 장비와 수거 시스템으로 번거로움을 없애드립니다.',
  },
  {
    title: '위생 점검 시 세탁 관련 서류가 없어 난감합니다',
    desc: '세탁 이력과 살균 공정 확인서를 제공합니다. 위생 점검·HACCP 대응 시 즉시 활용 가능한 문서로 관리하세요.',
  },
];

const SERVICES = [
  {
    num: '01',
    name: '수건 정기 세탁',
    sub: 'Towel Laundry',
    target: '헬스장·수영장·스파·미용실·마사지샵',
    desc: '매일 대량으로 나오는 수건을 정해진 일정에 맞춰 수거·세탁·납품합니다. 고온 살균으로 냄새·세균을 확실히 제거하고, 폭신한 볼륨감까지 복원합니다.',
    tags: ['고온 살균', '당일 납기', '정기 수거'],
  },
  {
    num: '02',
    name: '이불·린넨 세탁',
    sub: 'Bedding Laundry',
    target: '기업 연수원·수련원·게스트하우스·펜션',
    desc: '대형 이불·베개·매트리스 커버·린넨 전문 세탁. 부피 걱정 없이 정해진 날에 수거하고, 청결하게 포장하여 납품합니다.',
    tags: ['대형 이불 전용', '청정 포장', '정기 계약'],
  },
  {
    num: '03',
    name: '유니폼·앞치마 세탁',
    sub: 'Uniform Laundry',
    target: '식당·카페·미용실·서비스업 전반',
    desc: '직원 유니폼과 앞치마를 정기적으로 세탁합니다. 오염 제거와 형태 유지를 동시에 — 매일 깔끔한 유니폼으로 브랜드 이미지를 지킵니다.',
    tags: ['형태 유지', '오염 제거', '빠른 납기'],
  },
  {
    num: '04',
    name: '소모품 관리 패키지',
    sub: 'Supply Management',
    target: '헬스장·스파·연수원 관리 담당자',
    desc: '세탁 외 수선·교체 시기 알림까지. 수건·이불의 마모 상태를 체크하여 교체 제안을 드립니다. 세탁과 재고 관리를 한 창구로 해결하세요.',
    tags: ['교체 알림', '원스톱 관리'],
  },
];

const DIFFERENTIATORS = [
  {
    label: '고온 스팀 살균',
    title: '85°C 고온 살균 — 세균·냄새 원천 차단',
    desc: '일반 세탁기 온도(40~60°C)로는 제거되지 않는 세균을 85°C 고온 스팀으로 처리합니다. 헬스장·스파처럼 땀·피지 오염이 심한 수건도 깨끗하게 복원합니다.',
  },
  {
    label: '당일·익일 납기',
    title: '오늘 수거, 내일 납품 — 재고 최소화',
    desc: '오전 수거 → 당일 세탁 → 익일 아침 납품 시스템. 예비 재고 없이도 안정적으로 운영할 수 있습니다. 긴급 요청 시 당일 납품도 협의 가능합니다.',
  },
  {
    label: '세탁 이력 관리',
    title: '세탁 이력 추적 — 위생 점검 서류 제공',
    desc: '세탁 횟수·일자·살균 공정이 기록된 이력서를 제공합니다. 위생 점검, 구청 감사, HACCP 대응 시 즉시 제출 가능한 서류로 안심하세요.',
  },
  {
    label: '수거·배송 직영',
    title: '직영 수거·배송 — 중간 업체 없음',
    desc: '외주 없는 직영 운영으로 분실·혼입을 방지합니다. 정해진 기사가 정해진 경로로 — 담당자가 달라질 걱정 없이 안정적인 서비스를 받으실 수 있습니다.',
  },
];

const INDUSTRIES = [
  { name: '헬스장·피트니스', desc: '수건 일일 대량 세탁' },
  { name: '미용실·스파', desc: '타올·가운 정기 세탁' },
  { name: '기업 연수원', desc: '이불·린넨 정기 납품' },
  { name: '수련원·펜션', desc: '침구류 세탁·포장' },
];

const PROCESS_STEPS = [
  { step: '01', title: '정기 수거', desc: '지정 요일·시간에 전용 차량이 방문. 수량 확인 후 수거증 발급.' },
  { step: '02', title: '고온 살균 세탁', desc: '85°C 스팀 살균 → 세탁 → 건조 → 상태 검수. 이상 발견 시 즉시 연락.' },
  { step: '03', title: '포장 후 납품', desc: '청정 포장 후 익일 지정 장소 납품. 세탁 이력서 함께 제공.' },
];

const FAQ_ITEMS = [
  {
    question: '수거부터 납품까지 얼마나 걸리나요?',
    answer: '오전 수거 기준 익일 아침 납품이 기본입니다. 긴급의 경우 당일 납품도 사전 협의로 가능합니다.',
  },
  {
    question: '최소 계약 수량이 있나요?',
    answer: '수량 제한 없이 계약 가능합니다. 소규모 미용실부터 대형 연수원까지 수량에 맞는 최적 플랜을 제안드립니다.',
  },
  {
    question: '이불처럼 큰 세탁물도 가능한가요?',
    answer: '대형 산업용 세탁기와 건조기를 보유하고 있어 더블·킹사이즈 이불, 매트리스 커버도 처리 가능합니다.',
  },
  {
    question: '위생 서류를 발급받을 수 있나요?',
    answer: '세탁 이력, 살균 공정 확인서를 정기 제공합니다. 위생 점검이나 HACCP 심사 시 바로 사용 가능한 형태입니다.',
  },
  {
    question: '전국 수거·배송이 가능한가요?',
    answer: '수도권 직영 배송 기본, 그 외 지역은 사전 협의 후 정기 계약으로 운영 가능합니다. 먼저 전화로 지역을 확인해 주세요.',
  },
];

export default function Home() {
  return (
    <>
      <StructuredData type="LocalBusiness" />
      <StructuredData type="FAQPage" items={FAQ_ITEMS} />

      {/* ===== HERO ===== */}
      <section className="relative text-white overflow-hidden min-h-[90vh] flex items-center bg-slate-900">
        {/* 히어로 이미지 플레이스홀더 — 수건/세탁 현장 이미지로 교체 */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
          <div className="text-slate-700 text-center">
            <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-slate-700 flex items-center justify-center mx-auto mb-3">
              <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            <p className="text-xs">히어로 배경 이미지</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent" />

        <div className="max-w-6xl mx-auto px-4 relative z-20 w-full pt-10">
          <div className="max-w-3xl">
            <FadeIn direction="up">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-px bg-cyan-400" />
                <p className="text-cyan-400 text-xs font-black tracking-[0.4em] uppercase">B2B Laundry Service</p>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1.05] tracking-tighter">
                수건·이불,<br />
                <span className="text-cyan-400">위생은 데이터로 증명합니다</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-xl mb-6 leading-relaxed">
                헬스장·미용실·연수원 전문 세탁 서비스.<br />
                고온 살균부터 당일 납기까지 — 한 계약으로 해결합니다.
              </p>
              <div className="flex flex-wrap gap-3 mb-12">
                {['고온 살균 85°C', '당일·익일 납기', '수거·배송 직영', '정기 계약'].map((tag) => (
                  <span key={tag} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full">{tag}</span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <a
                  href="tel:01067226744"
                  className="group flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-white px-9 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-cyan-900/40"
                >
                  무료 상담 신청
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <Link href="/contact/" className="flex items-center gap-2 border-2 border-white/30 hover:border-white/60 text-white font-bold text-lg px-9 py-5 rounded-2xl transition-all">
                  견적 문의
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== Trust Bar ===== */}
      <section className="bg-slate-900 border-t border-slate-800 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-slate-700/50">
            {TRUST_METRICS.map((item, i) => (
              <div key={i} className="px-8 py-6 flex flex-col gap-2 text-center">
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">{item.label}</p>
                <div className="flex items-baseline gap-1 justify-center">
                  {item.value === '전국' ? (
                    <span className="text-5xl md:text-6xl font-black text-white tracking-tighter">전국</span>
                  ) : (
                    <>
                      <CountUp
                        end={parseFloat(item.value)}
                        duration={2}
                        className="text-6xl md:text-7xl font-black text-white tracking-tighter"
                      />
                      <span className="text-2xl font-black text-cyan-400">{item.unit}</span>
                    </>
                  )}
                </div>
                <p className="text-slate-400 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 문제점 ===== */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <FadeIn direction="up">
            <div className="mb-14">
              <p className="text-slate-400 text-xs font-black uppercase tracking-[0.3em] mb-4">The Problem</p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                지금 세탁 관리,<br />
                <span className="text-slate-400">이런 불편함 없으신가요?</span>
              </h2>
            </div>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PAIN_POINTS.map((item, i) => (
              <StaggerItem key={i}>
                <div className="relative bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300 overflow-hidden group">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-400 rounded-l-2xl" />
                  <span className="absolute top-6 right-7 text-7xl font-black text-gray-50 leading-none select-none group-hover:text-gray-100 transition-colors">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-black text-slate-900 text-base mb-3 leading-snug pr-12">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <FadeIn delay={0.3} direction="up">
            <div className="mt-8 flex items-center gap-4 bg-cyan-50 border border-cyan-200 rounded-2xl px-7 py-5">
              <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
              </div>
              <p className="text-cyan-900 text-sm font-bold">크린솔루션은 위 4가지 고민을 한 번에 해결합니다</p>
              <a href="tel:01067226744" className="ml-auto text-cyan-700 hover:text-cyan-900 font-black text-sm whitespace-nowrap hidden sm:block">
                지금 문의하기 →
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ===== 서비스 ===== */}
      <section className="py-24 px-4 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <FadeIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div>
                <p className="text-cyan-600 text-xs font-black uppercase tracking-[0.3em] mb-4">Services</p>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                  업종별 맞춤<br />세탁 서비스
                </h2>
              </div>
              <Link href="/services/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 border border-gray-300 hover:border-slate-400 bg-white px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-sm self-start md:self-auto">
                전체 서비스 보기 →
              </Link>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SERVICES.map((svc) => (
              <StaggerItem key={svc.name}>
                <Link href="/services/">
                  <div className="group bg-white rounded-2xl border border-gray-200 hover:border-cyan-300 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer h-full overflow-hidden">
                    <div className="h-1 w-full bg-gray-100 group-hover:bg-cyan-500 transition-colors duration-300" />
                    <div className="p-8 flex flex-col h-full">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <span className="inline-block text-[10px] font-black text-cyan-600 tracking-[0.3em] uppercase mb-2">{svc.sub}</span>
                          <h3 className="text-2xl font-black text-slate-900 group-hover:text-cyan-700 transition-colors leading-tight">{svc.name}</h3>
                          <p className="text-xs text-slate-400 mt-1 font-medium">{svc.target}</p>
                        </div>
                        <span className="text-4xl font-black text-gray-100 group-hover:text-cyan-50 transition-colors leading-none flex-shrink-0 ml-4">{svc.num}</span>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed flex-grow mb-6">{svc.desc}</p>
                      <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                        <div className="flex flex-wrap gap-2">
                          {svc.tags.map((t) => (
                            <span key={t} className="text-xs font-bold text-slate-400 bg-gray-50 group-hover:bg-cyan-50 group-hover:text-cyan-600 px-3 py-1 rounded-full border border-gray-200 group-hover:border-cyan-200 transition-all">{t}</span>
                          ))}
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-cyan-500 flex items-center justify-center flex-shrink-0 transition-all">
                          <svg className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===== 차별화 — 다크 ===== */}
      <section className="py-24 px-4 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <FadeIn direction="up">
            <div className="mb-14">
              <p className="text-cyan-400 text-xs font-black uppercase tracking-[0.3em] mb-4">Why Crinsolution</p>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">4가지 차별화</h2>
              <p className="text-slate-400 text-base mt-3">일반 세탁소에서는 기대할 수 없는 것들</p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DIFFERENTIATORS.map((d, i) => (
              <StaggerItem key={d.label}>
                <div className="group flex gap-6 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-cyan-500/40 rounded-2xl p-8 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-all">
                    <span className="text-cyan-400 text-xs font-black">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div>
                    <span className="text-cyan-400 text-xs font-black tracking-[0.2em] uppercase block mb-2">{d.label}</span>
                    <h3 className="text-base font-black text-white mb-2 leading-snug">{d.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{d.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* 이미지 플레이스홀더 2칸 */}
          <div className="grid grid-cols-2 gap-4 mt-5">
            <FadeIn direction="up" delay={0.1}>
              <div className="relative rounded-2xl overflow-hidden h-52 bg-slate-800 border-2 border-dashed border-slate-700 flex flex-col items-center justify-center gap-2">
                <svg className="w-10 h-10 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <p className="text-slate-600 text-xs font-bold">세탁 현장 이미지</p>
                <p className="text-slate-700 text-xs">예: 고온 살균 공정 사진</p>
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden h-52 bg-slate-800 border-2 border-dashed border-slate-700 flex flex-col items-center justify-center gap-2">
                <svg className="w-10 h-10 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <p className="text-slate-600 text-xs font-bold">납품 이미지</p>
                <p className="text-slate-700 text-xs">예: 포장된 수건·이불 납품 사진</p>
              </div>
            </FadeIn>
          </div>

          <FadeIn direction="up" delay={0.2}>
            <div className="mt-8 pt-8 border-t border-slate-800 flex flex-wrap items-center gap-3">
              <span className="text-slate-500 text-xs font-black uppercase tracking-widest mr-2">주요 업종</span>
              {INDUSTRIES.map((ind) => (
                <div key={ind.name} className="flex items-center gap-2 bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-2">
                  <span className="text-slate-200 text-sm font-black">{ind.name}</span>
                  <span className="text-slate-500 text-xs">{ind.desc}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ===== 비주얼 밴드 — 이미지 플레이스홀더 ===== */}
      <section className="relative overflow-hidden h-72 md:h-[400px] bg-slate-800 flex items-center justify-center">
        <div className="absolute inset-0 flex flex-col items-center justify-center border-2 border-dashed border-slate-700">
          <svg className="w-14 h-14 text-slate-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          <p className="text-slate-600 text-sm font-bold">풀 와이드 배경 이미지</p>
          <p className="text-slate-700 text-xs mt-1">예: 세탁·건조 후 포장 현장 전경</p>
        </div>
        <div className="absolute inset-0 bg-slate-900/70" />
        <div className="relative flex flex-col items-center justify-center text-center px-4">
          <FadeIn direction="up">
            <p className="text-cyan-400 text-xs font-black uppercase tracking-widest mb-4">Clean & Fast</p>
            <h2 className="text-3xl md:text-4xl font-black text-white max-w-xl leading-tight">
              오늘 수거, 내일 아침 납품.<br />재고 부담 없이 운영하세요.
            </h2>
          </FadeIn>
        </div>
      </section>

      {/* ===== 프로세스 ===== */}
      <section className="py-32 px-4 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <FadeIn direction="up">
            <div className="text-center mb-24">
              <p className="text-cyan-600 text-sm font-black uppercase tracking-[0.3em] mb-4">Service Flow</p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                3단계로 완성되는<br />
                <span className="text-cyan-600">크린솔루션 위생 세탁</span>
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 relative">
            <div className="hidden md:block absolute top-16 left-0 w-full h-px bg-slate-100 -z-10" />
            {PROCESS_STEPS.map((step, i) => (
              <StaggerItem key={i}>
                <div className="relative text-center group">
                  <div className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto mb-10 transition-all duration-500 group-hover:bg-white group-hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.2)] group-hover:border-cyan-500/20 group-hover:-translate-y-2">
                    <span className="text-6xl md:text-7xl font-black text-slate-100 transition-colors group-hover:text-cyan-500/10 italic">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-cyan-600 transition-colors">{step.title}</h3>
                  <p className="text-slate-500 text-base leading-relaxed px-4 break-keep font-medium">{step.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </div>

          <FadeIn delay={0.4} direction="up">
            <div className="mt-24 p-10 bg-slate-900 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="text-center md:text-left">
                <p className="text-cyan-400 text-sm font-bold uppercase tracking-widest mb-3">Service Inquiries</p>
                <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
                  지금 세탁 일정과 수량을<br />
                  <span className="text-slate-400">무료로 상담받아보세요.</span>
                </h3>
              </div>
              <a href="tel:01067226744" className="bg-cyan-600 hover:bg-cyan-500 text-white px-10 py-5 rounded-2xl font-black text-xl transition-all hover:scale-105 shadow-xl shadow-cyan-900/40">
                상담 신청하기
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <FAQ items={FAQ_ITEMS} title="자주 묻는 질문" />

      {/* ===== CTA ===== */}
      <section className="py-28 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto">
          <FadeIn direction="up">
            <div className="text-center mb-12">
              <p className="text-cyan-400 text-xs font-black uppercase tracking-widest mb-6">Contact Us</p>
              <h2 className="text-4xl md:text-5xl font-black mb-5 leading-tight">
                수건·이불 세탁, 지금 바로<br />
                <span className="text-cyan-400">무료 상담 받으세요.</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
                수량·업종·지역에 맞는 최적 플랜을 제안해 드립니다.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a href="tel:01067226744" className="group flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-white font-black text-xl px-12 py-5 rounded-2xl transition-all shadow-xl shadow-cyan-900/40">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                010-6722-6744 전화 상담
              </a>
              <Link href="/contact/" className="flex items-center justify-center border-2 border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-bold text-xl px-12 py-5 rounded-2xl transition-all">
                온라인 문의
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 text-slate-600 text-sm">
              <span>평일 09:00 ~ 18:00</span>
              <span>·</span>
              <span>전국 수거·배송 가능</span>
              <span>·</span>
              <span>정기 계약 전담 담당자 배정</span>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
