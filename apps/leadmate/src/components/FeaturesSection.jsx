import React from 'react';
import { motion } from 'framer-motion';
import { Network, Search, Zap, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <Search className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
    title: "Advanced Targeting",
    description: "Find exactly who you need using smart filters, sales navigator integration, and AI-driven precision matching.",
  },
  {
    icon: <Zap className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
    title: "Smart Sequences",
    description: "Create multi-channel outreach campaigns that adapt based on prospect behavior and reply status.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    title: "Cloud-based Safety",
    description: "Dedicated residential proxies and human-like delays keep your LinkedIn account 100% safe and secure.",
  },
  {
    icon: <Network className="w-6 h-6 text-rose-600 dark:text-rose-400" />,
    title: "Unified Inbox",
    description: "Manage all your LinkedIn interactions in a single, simple dashboard. Never miss an important reply again.",
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
            Everything you need to fill your pipeline
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Leadmate replaces your manual outreach with smart, automated campaigns built for meaningful conversations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-8 border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-all">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
