import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Zap, Shield, History, ArrowRight, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const features = [
  { icon: Zap, title: 'AI-Powered', desc: 'Remove.bg API gives studio-quality results in seconds.' },
  { icon: Shield, title: 'Secure & Private', desc: 'JWT auth keeps your account and images safe.' },
  { icon: History, title: 'Full History', desc: 'All your processed images saved for easy access.' },
];

export default function LandingPage() {
  const { darkMode, toggleDark } = useTheme();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-4 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
            <Scissors className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl text-gray-900 dark:text-white">BG<span className="text-violet-500">Remover</span></span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggleDark} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <Link to="/login" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            Sign In
          </Link>
          <Link to="/register" className="bg-violet-500 hover:bg-violet-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all shadow-md shadow-violet-500/30">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-16 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800 rounded-full px-4 py-1.5 text-sm text-violet-600 dark:text-violet-400 font-medium mb-6">
          <Zap className="w-3.5 h-3.5" />
          Powered by Remove.bg AI
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
          Remove Backgrounds<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-500">Instantly.</span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-10">
          Upload any image, let our AI strip the background in seconds. Download clean PNGs for design, e-commerce, or fun.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link to="/register" className="inline-flex items-center gap-2 bg-violet-500 hover:bg-violet-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-violet-500/40 text-sm">
            Start for Free <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/login" className="inline-flex items-center gap-2 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold px-7 py-3.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm">
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-16 pb-24">
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6">
              <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900/30 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-violet-500" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center py-6 text-sm text-gray-400 dark:text-gray-600 border-t border-gray-100 dark:border-gray-800">
        Built with MERN Stack + Remove.bg API · Resume Project
      </footer>
    </div>
  );
}
