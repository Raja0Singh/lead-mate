import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CtaSection() {
  return (
    <section className="py-24 bg-white dark:bg-slate-900 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-50 dark:bg-purple-900/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Ready to grow faster?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
            Join thousands of founders and sales teams who use Leadmate to entirely automate their LinkedIn growth engine.
          </p>
          <Link 
            to="/register" 
            className="inline-flex items-center justify-center px-10 py-5 text-lg font-semibold text-white transition-all duration-300 bg-indigo-600 rounded-full shadow-[0_8px_30px_rgb(79,70,229,0.2)] hover:shadow-[0_10px_40px_rgb(79,70,229,0.3)] hover:bg-indigo-700 hover:-translate-y-1"
          >
            Create Account
          </Link>
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400 font-medium">
            No credit card required. 14-day free trial.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
