
import React from 'react';
import { downloadRssFeed } from '../services/rssService';
import { MOCK_POSTS } from '../constants';
import { ViewType } from '../types';

interface FooterProps {
  onNavigate: (view: ViewType) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-12 md:py-16 mt-16 md:mt-24 transition-colors duration-300 pb-24 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          <div className="sm:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold italic text-white text-sm md:text-base shadow-md">D</div>
              <span className="text-lg md:text-xl font-black tracking-tight text-slate-900 dark:text-white transition-colors">DEVPULSE</span>
            </div>
            <p className="text-slate-500 dark:text-slate-500 max-w-sm text-sm md:text-base leading-relaxed transition-colors">
              Sharing the engineering journey through detailed documentation and weekly deep dives into the software landscape.
            </p>
            <div className="flex flex-wrap gap-4 md:gap-6">
               {['Twitter', 'GitHub', 'LinkedIn'].map(social => (
                 <a key={social} href="#" className="text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-white transition-colors text-xs md:text-sm font-bold uppercase tracking-wider">{social}</a>
               ))}
               <button 
                onClick={() => downloadRssFeed(MOCK_POSTS)}
                className="text-slate-400 dark:text-slate-500 hover:text-orange-600 dark:hover:text-orange-500 transition-colors text-xs md:text-sm font-bold uppercase tracking-wider"
               >
                 RSS
               </button>
            </div>
          </div>
          
          <div className="space-y-4 md:space-y-6">
            <h4 className="text-slate-900 dark:text-white font-black uppercase text-[10px] md:text-xs tracking-widest transition-colors">Content</h4>
            <ul className="space-y-3 text-slate-500 dark:text-slate-500 text-sm font-medium">
              <li><button onClick={() => onNavigate('blog')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left">All Articles</button></li>
              <li><button onClick={() => onNavigate('podcasts')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left">Podcast Archive</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left">Tech Stack & About</button></li>
            </ul>
          </div>

          <div className="space-y-4 md:space-y-6">
            <h4 className="text-slate-900 dark:text-white font-black uppercase text-[10px] md:text-xs tracking-widest transition-colors">Connect</h4>
            <ul className="space-y-3 text-slate-500 dark:text-slate-500 text-sm font-medium">
              <li><a href="mailto:hello@devpulse.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact Me</a></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left">Member Dashboard</button></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 md:mt-16 pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] md:text-[10px] text-slate-400 dark:text-slate-600 font-black uppercase tracking-[0.2em] text-center md:text-left transition-colors">
           <p>© 2024 DEVPULSE • ALL RIGHTS RESERVED</p>
           <p className="hidden sm:block">BUILT WITH REACT & GEMINI API</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
