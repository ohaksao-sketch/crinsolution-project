'use client';

import { useState } from 'react';
import StructuredData from './StructuredData';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
}

function FAQRow({ item, index }: { item: FAQItem; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-blue-50 transition-colors"
      >
        <span className="font-bold text-gray-800 pr-4">
          <span className="text-blue-600 mr-3">Q{index + 1}.</span>
          {item.question}
        </span>
        <span className="text-blue-600 text-xl flex-shrink-0">
          {open ? '−' : '+'}
        </span>
      </button>
      {open && (
        <div className="px-6 py-5 bg-blue-50 border-t border-gray-200">
          <p className="text-gray-700 leading-relaxed">
            <span className="font-bold text-blue-700 mr-2">A.</span>
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FAQ({ items, title = '자주 묻는 질문' }: FAQProps) {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <StructuredData type="FAQPage" items={items} />
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-black text-center text-gray-900 mb-12">
          {title}
        </h2>
        <div className="space-y-3">
          {items.map((item, idx) => (
            <FAQRow key={idx} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
