"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQ() {
  const faqs = [
    {
      question: "What insurance policy is best for me?",
      answer: "The best policy depends on your specific needs, financial situation, family size, and goals. We recommend scheduling a free consultation with our experts to assess your requirements and compare plans from multiple providers to find your perfect fit.",
    },
    {
      question: "How do I file a claim?",
      answer: "Filing a claim is simple. You can register it online through our portal, use our mobile app, or call our 24/7 dedicated toll-free helpline. Our claim settlement team will guide you through the specific documents needed for your type of claim.",
    },
    {
      question: "What documents are required?",
      answer: "Required documents vary by claim type. Generally, you need a filled claim form, policy copy, identity proof, and incident-specific documents (like medical bills for health, FIR for motor theft, etc.). A detailed checklist will be provided upon claim intimation.",
    },
    {
      question: "How long does claim approval take?",
      answer: "We strive for fast processing. For standard health and motor claims with all correct documentation, approval can take as little as 24-48 hours. More complex claims may take 7-14 working days depending on the surveyor's verification.",
    },
    {
      question: "Can I compare multiple insurance plans?",
      answer: "Absolutely! We partner with leading insurance providers. Our advisors will present you with a comparative analysis of different plans, highlighting premiums, coverage limits, exclusions, and claim settlement ratios to help you make an informed choice.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-10 md:py-10 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">Got Questions?</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
          <p className="text-lg text-slate-600">
            Find quick answers to common questions about our insurance policies and claim procedures.
          </p>
        </div>

        <div className="flex flex-col md:space-y-4 bg-white md:bg-transparent rounded-[28px] md:rounded-none border border-slate-100 md:border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:shadow-none overflow-hidden md:overflow-visible">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`transition-all duration-200 overflow-hidden md:border md:rounded-xl border-b border-slate-100 md:border-b last:border-b-0 md:last:border-b ${
                openIndex === index 
                  ? "md:border-blue-600 md:shadow-md md:ring-1 md:ring-blue-600 bg-blue-50/30 md:bg-white" 
                  : "md:border-slate-200 md:hover:border-blue-300 bg-white"
              }`}
            >
              <button
                className="w-full px-5 py-4 md:px-6 md:py-5 text-left flex justify-between items-center bg-transparent active:bg-slate-50 md:active:bg-transparent transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`text-[15px] md:text-base font-semibold md:font-bold pr-4 ${openIndex === index ? 'text-blue-700 md:text-slate-900' : 'text-slate-800 md:text-slate-900'}`}>
                  {faq.question}
                </span>
                <div className={`size-8 md:size-auto rounded-full flex items-center justify-center shrink-0 transition-colors ${openIndex === index ? 'bg-blue-100 md:bg-transparent' : 'bg-slate-50 md:bg-transparent'}`}>
                  <ChevronDown 
                    className={`size-5 md:size-5 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180 text-blue-600" : "text-slate-400 md:text-blue-600"
                    }`} 
                  />
                </div>
              </button>
              <div 
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-5 md:px-6 md:pb-5 text-slate-600 text-[14px] md:text-base leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
