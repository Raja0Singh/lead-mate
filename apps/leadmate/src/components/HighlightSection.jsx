import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';

export default function HighlightSection() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-[#0B1120] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl bg-gradient-to-br from-purple-600 via-indigo-600 to-indigo-800 p-1 md:p-1.5 shadow-2xl overflow-hidden"
        >
          <div className="bg-slate-900 rounded-[1.35rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
            {/* Subtle inner glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-[100px] opacity-30 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen filter blur-[100px] opacity-30 pointer-events-none"></div>

            <div className="md:w-1/2 relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Increase your reply rate by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-300">40%</span>
              </h2>
              <p className="text-indigo-100 text-lg mb-8 leading-relaxed">
                By bypassing the rigid structures of manual networking, our tailored sequencing mimics human variation, ensuring your messages land safely and resonate warmly with decision makers.
              </p>
              <a href="/register" className="inline-block bg-white text-indigo-700 font-semibold px-8 py-4 rounded-full hover:bg-slate-50 hover:shadow-lg transition-all hover:scale-105 active:scale-95">
                Try Now for Free
              </a>
            </div>

            <div className="md:w-1/2 w-full relative z-10">
              <div className="bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl p-6 shadow-xl w-full">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center space-x-3 text-white font-medium">
                    <BarChart3 className="w-5 h-5 text-indigo-300" />
                    <span>Campaign Analytics</span>
                  </div>
                  <span className="text-emerald-400 font-semibold flex items-center text-sm">
                    +40% <span className="text-slate-400 ml-1 text-xs">vs last month</span>
                  </span>
                </div>
                
                {/* Fake Chart Lines */}
                <div className="space-y-4 pt-2 relative">
                   <div className="h-6 w-full flex items-end justify-between items-center space-x-2">
                     <span className="text-xs text-indigo-200 min-w-[40px]">Replies</span>
                     <div className="h-4 bg-purple-500/80 rounded-full flex-grow relative overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         whileInView={{ width: '85%' }}
                         viewport={{ once: true }}
                         transition={{ duration: 1.5, delay: 0.2 }}
                         className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-400 to-indigo-400"
                       ></motion.div>
                     </div>
                     <span className="text-xs text-white font-semibold">1,245</span>
                   </div>
                   
                   <div className="h-6 w-full flex items-end justify-between items-center space-x-2">
                     <span className="text-xs text-indigo-200 min-w-[40px]">Connects</span>
                     <div className="h-4 bg-indigo-500/80 rounded-full flex-grow relative overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         whileInView={{ width: '65%' }}
                         viewport={{ once: true }}
                         transition={{ duration: 1.5, delay: 0.4 }}
                         className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-400 to-blue-400"
                       ></motion.div>
                     </div>
                     <span className="text-xs text-white font-semibold">3,892</span>
                   </div>
                   
                   <div className="h-6 w-full flex items-end justify-between items-center space-x-2">
                     <span className="text-xs text-indigo-200 min-w-[40px]">Sent</span>
                     <div className="h-4 bg-blue-500/80 rounded-full flex-grow relative overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         whileInView={{ width: '95%' }}
                         viewport={{ once: true }}
                         transition={{ duration: 1.5, delay: 0.6 }}
                         className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-400 to-cyan-400"
                       ></motion.div>
                     </div>
                     <span className="text-xs text-white font-semibold">10,240</span>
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
