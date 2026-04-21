"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function ServicesFAQ({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`overflow-hidden rounded-xl border transition-all duration-300 ${
              isOpen
                ? "border-brand-gold/40 bg-white shadow-lg shadow-brand-gold/5"
                : "border-gray-200 bg-white hover:border-brand-sand/60"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300 ${
                    isOpen
                      ? "bg-brand-gold text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {idx + 1}
                </span>
                <span
                  className={`text-base font-bold transition-colors duration-200 ${
                    isOpen ? "text-navy" : "text-gray-700"
                  }`}
                >
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`size-5 shrink-0 text-brand-gold transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-gray-100 px-6 pb-6 pt-4">
                  <p className="pl-12 text-sm leading-7 text-gray-600">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
