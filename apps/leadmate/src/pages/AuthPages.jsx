import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, Mail, Lock, Github } from 'lucide-react';

export const LoginPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
      <Link to="/" className="fixed top-8 left-8 flex items-center space-x-2 text-slate-500 hover:text-indigo-600 transition-colors">
        <ArrowLeft size={20} />
        <span className="font-semibold">Back to home</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800">
          <div className="p-8 md:p-10">
            <div className="flex items-center space-x-2 mb-8 justify-center">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-black dark:text-white tracking-tighter">
                LEADMATE
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-2">Welcome back</h1>
            <p className="text-slate-500 dark:text-slate-400 text-center mb-8">Enter your credentials to access your account</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="email" 
                    placeholder="name@company.com" 
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Password</label>
                  <a href="#" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  />
                </div>
              </div>

              <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 dark:shadow-none transform active:scale-95">
                Sign In
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100 dark:border-slate-800"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white dark:bg-slate-900 px-4 text-slate-400 font-bold">Or continue with</span></div>
            </div>

            <button className="w-full py-4 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-bold transition-all flex items-center justify-center space-x-3 border border-slate-200 dark:border-slate-700">
              <Github size={20} />
              <span>GitHub</span>
            </button>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-slate-800/50 text-center border-t border-slate-100 dark:border-slate-800">
             <p className="text-sm text-slate-500">Don't have an account? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Sign up for free</Link></p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
      <Link to="/" className="fixed top-8 left-8 flex items-center space-x-2 text-slate-500 hover:text-indigo-600 transition-colors">
        <ArrowLeft size={20} />
        <span className="font-semibold">Back to home</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800">
          <div className="p-8 md:p-10">
            <div className="flex items-center space-x-2 mb-8 justify-center">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-black dark:text-white tracking-tighter">
                LEADMATE
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-2">Create account</h1>
            <p className="text-slate-500 dark:text-slate-400 text-center mb-8">Start your 14-day free trial today</p>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">First Name</label>
                    <input 
                      type="text" 
                      placeholder="John" 
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Doe" 
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                    />
                  </div>
               </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input 
                    type="email" 
                    placeholder="john@company.com" 
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input 
                    type="password" 
                    placeholder="Minimum 8 characters" 
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4" />
                <span className="text-xs text-slate-500">I agree to the <a href="#" className="text-indigo-600 underline">Terms of Service</a></span>
              </div>

              <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 dark:shadow-none mt-4 transform active:scale-95">
                Create Account
              </button>
            </form>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-slate-800/50 text-center border-t border-slate-100 dark:border-slate-800">
             <p className="text-sm text-slate-500">Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Sign in</Link></p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
