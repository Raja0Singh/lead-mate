import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, TrendingUp } from 'lucide-react';

export default function HeroSection() {
  const [counter, setCounter] = useState(1204);

  useEffect(() => {
    const interval = setInterval(() => {
      // randomly increment 1 or 2 to simulate real events
      setCounter(prev => prev + Math.floor(Math.random() * 3));
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center justify-center">
      {/* Background gradients */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob dark:opacity-20"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 dark:opacity-20 text-white"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000 dark:opacity-20 text-white"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-100 dark:border-indigo-800 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
          <span className="text-sm font-medium text-indigo-800 dark:text-indigo-300">
            🔥 {counter.toLocaleString()}+ campaigns created today
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-6 max-w-4xl mx-auto"
        >
          Automate Your LinkedIn <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
            Outreach Smarter
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10"
        >
          Scale your network, generate qualified leads, and close deals faster without lifting a finger. The most secure B2B automation platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="/register"
            className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 bg-indigo-600 rounded-full shadow-[0_4px_14px_0_rgb(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:-translate-y-1"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="#demo"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 transition-all duration-200 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-indigo-200 dark:hover:border-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 hover:-translate-y-1 shadow-sm"
          >
            <Play className="mr-2 h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            Watch Live Demo
          </a>
        </motion.div>

        {/* Dashboard Mockup snippet */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
          className="mt-20 mx-auto max-w-5xl relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-[#0B1120] via-transparent to-transparent z-20 h-full w-full pointer-events-none"></div>
          <div className="relative rounded-2xl border border-slate-200/50 dark:border-slate-700/50 bg-white/40 dark:bg-slate-800/40 backdrop-blur-2xl shadow-2xl overflow-hidden p-2">
            <div className="rounded-xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm flex flex-col h-[300px] md:h-[500px] w-full overflow-hidden">
              {/* Header */}
              <div className="h-14 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-6 bg-slate-50/50 dark:bg-slate-800/30">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-rose-400"></div>
                  <div className="h-3 w-3 rounded-full bg-amber-400"></div>
                  <div className="h-3 w-3 rounded-full bg-emerald-400"></div>
                  <div className="ml-4 h-4 w-32 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50"></div>
                  <div className="h-4 w-20 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                </div>
              </div>
              
              <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <div className="w-16 md:w-56 border-r border-slate-100 dark:border-slate-800 p-4 space-y-6 hidden sm:block bg-slate-50/30 dark:bg-slate-800/10">
                  <div className="space-y-3">
                    <div className="h-3 w-full bg-indigo-100 dark:bg-indigo-900/30 rounded-full"></div>
                    <div className="h-8 w-full bg-indigo-600/10 dark:bg-indigo-600/20 rounded-lg"></div>
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="h-8 w-full bg-slate-100 dark:bg-slate-800 rounded-lg"></div>
                    ))}
                  </div>
                  <div className="pt-6 space-y-3">
                    <div className="h-3 w-2/3 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                    <div className="h-20 w-full bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-3">
                       <div className="h-2 w-full bg-white/20 rounded-full mb-2"></div>
                       <div className="h-2 w-2/3 bg-white/20 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6 overflow-hidden space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 bg-white dark:bg-slate-800/50 shadow-sm">
                        <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-700 rounded-full mb-3"></div>
                        <div className="flex items-end justify-between">
                           <div className="h-6 w-12 bg-slate-300 dark:bg-slate-600 rounded-full"></div>
                           <div className={`h-4 w-10 rounded-full ${i === 1 ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600'} flex items-center justify-center text-[10px] font-bold`}>
                             +12%
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-6 bg-white dark:bg-slate-800/50 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-8">
                       <div className="h-4 w-40 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                       <div className="flex space-x-2">
                         <div className="h-6 w-16 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                         <div className="h-6 w-16 bg-indigo-600 rounded-full"></div>
                       </div>
                    </div>
                    {/* Fake Chart Lines */}
                    <div className="flex-1 flex items-end space-x-2 md:space-x-4 h-32 md:h-48">
                       {[60, 40, 80, 50, 90, 70, 100, 85, 60, 75, 95, 80].map((h, i) => (
                         <div key={i} className="flex-1 flex flex-col items-center group/bar">
                            <motion.div 
                              initial={{ height: 0 }}
                              animate={{ height: `${h}%` }}
                              transition={{ duration: 1, delay: 0.7 + (i * 0.05) }}
                              className={`w-full rounded-t-sm md:rounded-t-md ${i % 3 === 0 ? 'bg-indigo-500' : 'bg-indigo-400 group-hover/bar:bg-indigo-300'} transition-colors`}
                            />
                         </div>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
