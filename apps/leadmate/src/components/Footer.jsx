import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-black dark:text-white tracking-tighter">
                LEADMATE
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-xs mb-8 leading-relaxed">
              The smartest LinkedIn automation tool for founders, sales teams, and marketing agencies. Scale your network safely.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                 <Twitter size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                 <Linkedin size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                 <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Product</h4>
            <ul className="space-y-4">
              <li><Link to="#features" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</Link></li>
              <li><Link to="#pricing" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Live Demo</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Security</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About Us</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Carrers</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Blog</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><Link to="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 dark:text-slate-500 text-sm">
            © {currentYear} Leadmate. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
             <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-slate-400 text-xs font-medium">All systems operational</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
