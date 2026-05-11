import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Is Leadmate safe for my LinkedIn account?",
    answer: "Yes! Leadmate is built with security as a priority. We use cloud-based residential proxies that match your actual location and implement human-like delays. We never ask for your password directly and follow all LinkedIn's latest safe-use best practices."
  },
  {
    question: "How is Leadmate different from other automation tools?",
    answer: "Unlike basic bots, Leadmate uses AI to personalize your outreach based on a prospect's recent activity and profile. Our 'Smart Sequences' adapt to replies, so you never send a follow-up to someone who already responded. Plus, our dashboard feels like a premium CRM."
  },
  {
    question: "Do I need a LinkedIn Premium or Sales Navigator account?",
    answer: "While Leadmate works with free LinkedIn accounts, we highly recommend Sales Navigator for the best results. It allows for much more granular targeting and higher outreach limits, which Leadmate can fully leverage."
  },
  {
    question: "Can I manage multiple accounts?",
    answer: "Yes, our Business plan is designed for agencies and large sales teams. You can manage multiple LinkedIn accounts from a single dashboard with shared team assets and unified reporting."
  }
];

function FaqItem({ question, answer, isOpen, toggle }) {
  return (
    <div className="border-b border-slate-200 dark:border-slate-800 last:border-0">
      <button
        onClick={toggle}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {question}
        </span>
        <ChevronDown 
          className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Everything you need to know about Leadmate.
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/30 rounded-3xl p-4 md:p-8 border border-slate-100 dark:border-slate-800">
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              toggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
