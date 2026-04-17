import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import FAQ from '@/components/FAQ';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: '서비스 — 방진복·제전복·무진복·위생복 세탁',
  description:
    '워시온의 산업용 특수 세탁 서비스. 방진복, 제전복, 무진복, 위생복 초순수 세탁. 수거·배송·수선·전사 통합 제공.',
  alternates: { canonical: 'https://washon.co.kr/services/' },
};

const SERVICES = [
  {
    num: '01',
    name: '방진복 세탁',
    sub: 'Cleanroom Garment Laundry',
    target: '반도체·디스플레이·항공우주 클린룸',
    features: [
      '일 30톤 생산 초순수(RO수) 사용',
      '미세 파티클 관리 (Class 1~1,000 대응)',
      '브랜드·수량 제한 없는 유연한 계약',
      '세탁 후 개별 청정 진공 포장',
    ],
    desc: '클린룸의 청정도는 방진복의 관리 수준에 결정됩니다. 워시온은 일반 용수가 아닌, 자체 생산한 초순수 RO수로 세탁하여 섬유 속 미세 불순물까지 제거합니다. 대형 업체 수준의 품질을 까다로운 조건 없이 제공합니다.',
  },
  {
    num: '02',
    name: '제전복 세탁',
    sub: 'ESD Garment Laundry',
    target: '정전기 민감 반도체·전자부품 공장',
    features: [
      '카본 혼방 소재 전용 세탁 공정',
      'KS C IEC 61340-5-1 기준 표면저항 측정',
      '기능 저하 의류 선별 및 보고',
      'RFID 기반 세탁 횟수 자동 추적',
    ],
    desc: '제전복은 세탁 횟수가 늘어날수록 정전기 방지 기능이 소실됩니다. 워시온은 세탁 후 표준 규격에 따른 ESD 검사를 통해 성능을 확인하며, 수명이 다한 의류는 데이터로 선별하여 현장의 사고 발생 가능성을 낮춥니다.',
  },
  {
    num: '03',
    name: '무진복 세탁',
    sub: 'Cleanroom Coverall Laundry',
    target: '의약·식품·바이오 고청정 현장',
    features: [
      'GMP 가이드라인 준수 청정 공정',
      '교차 오염 방지를 위한 공정 분리',
      '입고 후 3~5일 빠른 회송 사이클',
      '철저한 수선 및 로고 전사 통합 관리',
    ],
    desc: '의약 및 식품 현장의 무진복은 오염 방지가 핵심입니다. GMP 기준에 부합하는 세탁 공정과 엄격한 관리를 통해 현장의 위생 수준을 유지합니다. 빠른 반납 일정으로 예비 재고 확보 부담을 줄여드립니다.',
  },
  {
    num: '04',
    name: '위생복 세탁',
    sub: 'Hygiene Uniform Laundry',
    target: '식품 가공·조리·일반 위생 현장',
    features: [
      '고온 스팀 살균 및 건조 처리',
      'HACCP/식품안전 관리 기준 적용',
      '대량 및 소량 유연한 수거 대응',
      '원스톱 수선 및 소모품 관리',
    ],
    desc: '가정용 세탁기나 일반 세탁소에서는 해결하기 힘든 찌든 오염과 세균을 고온 살균 세탁으로 처리합니다. 식품 안전 기준에 맞춘 철저한 위생 관리로 작업자의 안전과 식품의 품질을 동시에 보호합니다.',
  },
];

const ADD_SERVICES = [
  {
    num: '01',
    title: '수선 서비스',
    desc: '방진복 파손·마모 부위 수선. 세탁 의뢰 시 함께 처리하여 별도 비용과 시간을 절약합니다.',
  },
  {
    num: '02',
    title: '전사 서비스',
    desc: '회사 로고, 직원 번호, 부서명 전사 처리. 신규 발주 시 또는 세탁 의뢰와 동시 진행 가능.',
  },
  {
    num: '03',
    title: '정기 계약',
    desc: '주간·격주·월간 정기 수거·배송 계약. 전담 담당자 배정 및 월간 세탁 이력 리포트 제공.',
  },
];

const SERVICE_FAQ = [
  {
    question: '정기 계약 시 어떤 혜택이 있나요?',
    answer:
      '정기 계약 시 전담 담당자 배정, 우선 수거 스케줄, 수선·전사 통합 관리, 월간 세탁 이력 리포트를 제공합니다. 장기 계약 시 단가 협의도 가능합니다.',
  },
  {
    question: '긴급 세탁도 가능한가요?',
    answer:
      '사전 협의에 따라 긴급 세탁 처리가 가능합니다. 먼저 전화(010-6722-6744)로 문의해 주시면 일정을 조율해 드립니다.',
  },
  {
    question: '세탁 후 품질 검사는 어떻게 이루어지나요?',
    answer:
      '세탁 완료 후 육안 검사를 실시하며, ESD 제전복의 경우 표면저항 ESD 검사를 진행합니다. 이상이 확인된 의복은 별도 처리 후 안내드립니다.',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <StructuredData type="FAQPage" items={SERVICE_FAQ} />

      {/* ===== 히어로 ===== */}
      <section className="relative text-white overflow-hidden min-h-[380px] flex items-center">
        <Image
          src="/images/img-closeup.png"
          alt="워시온 방진복 세탁 서비스"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 py-24">
          <p className="text-cyan-400 text-sm font-bold uppercase tracking-widest mb-4">Services</p>
          <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
            서비스 안내
          </h1>
          <p className="text-slate-300 text-lg max-w-lg">
            방진복·제전복·무진복·위생복 — 산업별 특수 세탁 전문 서비스
          </p>
        </div>
      </section>

      {/* ===== 서비스 목록 ===== */}
      <section className="py-24 px-4 bg-slate-950">
        <div className="max-w-5xl mx-auto space-y-6">
          {SERVICES.map((svc) => (
            <div
              key={svc.name}
              className="bg-slate-900/60 backdrop-blur-md border border-slate-800 hover:border-cyan-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 group"
            >
              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start gap-8">
                  <div className="flex-shrink-0">
                    <span className="text-xs font-black text-slate-600 group-hover:text-cyan-500 transition-colors">{svc.num}</span>
                  </div>
                  <div className="flex-grow">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                      <h2 className="text-2xl font-black text-white">{svc.name}</h2>
                      <span className="text-sm text-slate-500 font-medium">{svc.sub}</span>
                    </div>
                    <p className="text-cyan-400 text-sm font-bold mb-5">
                      대상: {svc.target}
                    </p>
                    <p className="text-slate-400 leading-relaxed mb-7 text-sm">{svc.desc}</p>
                    <div className="grid grid-cols-2 gap-3">
                      {svc.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 비주얼 밴드 ===== */}
      <section className="relative overflow-hidden h-64 md:h-80">
        <Image
          src="/images/img-clean-room.png"
          alt="세탁 완료 후 청정 포장 현장"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate-950/65" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <p className="text-cyan-400 text-sm font-bold uppercase tracking-widest mb-4">Quality Assured</p>
          <h2 className="text-2xl md:text-3xl font-black text-white">
            세탁 완료 후 품질 검사 · 개별 진공 포장 · 배송
          </h2>
        </div>
      </section>

      {/* ===== 보유 설비 ===== */}
      <section className="py-24 px-4 bg-slate-950">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="text-cyan-500 text-sm font-bold uppercase tracking-widest mb-3">Equipment</p>
            <h2 className="text-2xl font-black text-white">보유 설비</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: '/images/washing-machine.png', label: '전자동 세탁기' },
              { src: '/images/design3.png', label: '대형 산업용 세탁기' },
              { src: '/images/design2.png', label: '스팀 건조기' },
              { src: '/images/site-img1.png', label: 'RO 정수 시스템' },
            ].map((item) => (
              <div key={item.label} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                <div className="flex items-center justify-center bg-slate-800 h-40 p-4">
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={200}
                    height={160}
                    className="object-contain h-full w-auto drop-shadow-lg"
                  />
                </div>
                <p className="py-3 text-center text-sm font-bold text-slate-300 border-t border-slate-800">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 부가 서비스 ===== */}
      <section className="py-24 px-4 bg-slate-900 border-y border-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="text-cyan-500 text-sm font-bold uppercase tracking-widest mb-3">Add-on</p>
            <h2 className="text-2xl font-black text-white">부가 서비스</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ADD_SERVICES.map((s) => (
              <div key={s.num} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-7">
                <span className="text-xs font-black text-slate-600 block mb-4">{s.num}</span>
                <h3 className="font-black text-white mb-3">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <FAQ items={SERVICE_FAQ} title="서비스 관련 질문" />

      {/* ===== CTA ===== */}
      <section className="py-24 px-4 bg-slate-950 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-cyan-500 text-sm font-bold uppercase tracking-widest mb-6">Contact</p>
          <h2 className="text-3xl font-black mb-4">서비스 견적 문의</h2>
          <p className="text-slate-400 mb-10">수량, 종류, 빈도에 맞춰 최적의 플랜을 제안해 드립니다.</p>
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
              온라인 견적 문의
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
