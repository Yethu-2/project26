
import React from 'react';
import { Post, ViewType } from '../types';
import { MOCK_PODCASTS } from '../constants';

interface HomeProps {
  latestPosts: Post[];
  onNavigate: (view: ViewType, post?: Post) => void;
}

const Home: React.FC<HomeProps> = ({ latestPosts, onNavigate }) => {
  const latestEpisode = MOCK_PODCASTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-20 md:space-y-32 overflow-x-hidden">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center space-y-8 md:space-y-10 py-8 md:py-16 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-indigo-600/5 dark:bg-indigo-600/10 blur-[80px] md:blur-[120px] rounded-full -z-10 animate-pulse" />
        
        <div className="inline-flex items-center gap-3 px-3 md:px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[9px] md:text-[10px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600 dark:bg-indigo-500"></span>
          </span>
          System Status: Optimal • Studying Distributed Systems
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-tighter max-w-5xl text-slate-900 dark:text-white">
          Decoding the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 dark:from-indigo-500 dark:via-purple-500 dark:to-indigo-400">Modern Web</span> Stack.
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed font-medium px-4 md:px-0 transition-colors">
          I'm Alex, a developer and IT student documenting the journey through deep-dive technical articles and engineering-focused podcasts.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 w-full sm:w-auto px-4 sm:px-0">
          <button 
            onClick={() => onNavigate('blog')}
            className="group w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-slate-800 dark:hover:bg-indigo-50 transition-all flex items-center justify-center gap-3 shadow-2xl active:scale-95"
          >
            Explore Blog
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>
          <button 
            onClick={() => onNavigate('podcasts')}
            className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl font-black uppercase text-xs tracking-widest border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95"
          >
            Listen to Podcast
          </button>
        </div>

        <div className="pt-8 md:pt-12 flex flex-wrap justify-center gap-4 md:gap-8 opacity-40 dark:opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {['TypeScript', 'React', 'Node.js', 'Kubernetes', 'Go', 'Rust'].map(tech => (
            <span key={tech} className="mono text-[10px] md:text-xs font-bold tracking-widest text-slate-700 dark:text-slate-100">{tech}</span>
          ))}
        </div>
      </section>

      {/* Featured Posts */}
      <section className="space-y-12 md:space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 dark:border-slate-900 pb-8 md:pb-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Latest Insights</h2>
            <p className="text-slate-600 dark:text-slate-500 text-base md:text-lg font-medium max-w-xl">
              Fresh perspectives on software architecture, frontend engineering, and the future of AI.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('blog')}
            className="group flex items-center gap-3 text-indigo-600 dark:text-indigo-500 font-black uppercase text-xs tracking-widest hover:text-indigo-700 dark:hover:text-indigo-400 transition-colors"
          >
            View Full Archive
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {latestPosts.map(post => (
            <div 
              key={post.id}
              onClick={() => onNavigate('article', post)}
              className="group cursor-pointer flex flex-col h-full bg-white dark:bg-slate-900/30 rounded-[32px] border border-slate-200 dark:border-slate-800/50 hover:border-indigo-600 dark:hover:border-indigo-500/30 transition-all duration-500 overflow-hidden shadow-xl dark:shadow-none hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)]"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={post.coverImage} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                    Deep Dive Inside
                  </span>
                </div>
              </div>
              
              <div className="p-6 md:p-8 flex flex-col flex-grow space-y-4">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span className="text-indigo-600 dark:text-indigo-500">{post.category}</span>
                  <span className="text-slate-400 dark:text-slate-600 mono">{post.readTime}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-black leading-tight text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-500 text-sm font-medium line-clamp-3 leading-relaxed transition-colors">
                  {post.excerpt}
                </p>
                <div className="pt-6 mt-auto flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-700 uppercase tracking-widest">{post.date}</span>
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all shadow-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Podcast Highlight Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-slate-50 dark:from-indigo-900/40 dark:via-slate-900 dark:to-slate-950 rounded-[32px] md:rounded-[48px] p-6 md:p-16 lg:p-20 border border-indigo-100 dark:border-indigo-500/20 shadow-2xl relative overflow-hidden group transition-all duration-500">
        <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 dark:group-hover:opacity-10 transition-opacity hidden lg:block text-slate-900 dark:text-white">
           <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
        </div>
        
        <div className="relative flex flex-col lg:flex-row items-center gap-10 md:gap-16">
          <div className="w-full lg:w-1/3 shrink-0">
             <div className="relative aspect-square max-w-sm mx-auto lg:max-w-none rounded-[24px] md:rounded-[32px] overflow-hidden shadow-2xl group/thumb border border-slate-200 dark:border-slate-700">
                <img src={latestEpisode.thumbnail} className="w-full h-full object-cover" alt="" />
                <div className="absolute inset-0 bg-indigo-600/40 opacity-0 group-hover/thumb:opacity-100 transition-all flex items-center justify-center">
                  <button 
                    onClick={() => onNavigate('podcasts')}
                    className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-xl scale-75 group-hover/thumb:scale-100 transition-all"
                  >
                    <svg className="w-8 h-8 md:w-10 md:h-10 ml-1.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </button>
                </div>
                <div className="absolute top-4 left-4 bg-white/20 dark:bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/40">
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">Latest Episode</span>
                </div>
             </div>
          </div>
          
          <div className="flex-grow space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="space-y-3 md:space-y-4">
              <h4 className="text-indigo-600 dark:text-indigo-400 font-black uppercase text-[10px] md:text-xs tracking-[0.3em]">Featured Podcast Series</h4>
              <h2 className="text-3xl md:text-5xl font-black leading-tight text-slate-900 dark:text-white">{latestEpisode.title}</h2>
              <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed font-medium max-w-2xl mx-auto lg:mx-0">
                {latestEpisode.description}
              </p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 md:gap-8">
              <div className="flex items-center gap-3 text-slate-900 dark:text-white">
                 <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold italic text-white shrink-0">D</div>
                 <div className="text-left">
                    <div className="text-[11px] font-black uppercase">Guest Host</div>
                    <div className="text-[9px] text-slate-500 dark:text-slate-500 font-bold uppercase">Tech Lead @ Global Dev</div>
                 </div>
              </div>
              <div className="h-10 w-px bg-slate-200 dark:bg-slate-800 hidden md:block" />
              <div className="text-left">
                 <div className="text-[11px] font-black uppercase text-slate-900 dark:text-white">{latestEpisode.duration}</div>
                 <div className="text-[9px] text-slate-500 font-bold uppercase">Runtime</div>
              </div>
            </div>

            <button 
              onClick={() => onNavigate('podcasts')}
              className="w-full sm:w-auto bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-8 md:px-10 py-4 md:py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-slate-800 dark:hover:bg-indigo-50 transition-all shadow-xl active:scale-95"
            >
              Start Listening Now
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="space-y-8 md:space-y-10 order-2 md:order-1">
          <div className="space-y-4">
             <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">Personalizing the <br className="hidden md:block"/> Engineering Journey.</h2>
             <p className="text-slate-600 dark:text-slate-500 text-base md:text-lg font-medium leading-relaxed">
               DevPulse was born out of a desire to simplify complex architecture patterns. As an IT student, I found that the best way to learn is to teach. This platform is where academic rigor meets practical production-ready engineering.
             </p>
          </div>
          
          <div className="grid grid-cols-2 gap-x-8 md:gap-x-12 gap-y-8 md:gap-y-10">
            {[
              { label: 'Technical Articles', value: '50+' },
              { label: 'Podcast Episodes', value: '12' },
              { label: 'Newsletter Readers', value: '1.2k' },
              { label: 'GitHub Repos', value: '15' }
            ].map(stat => (
              <div key={stat.label} className="space-y-1">
                <div className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{stat.value}</div>
                <div className="text-indigo-600 dark:text-indigo-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

          <button className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white border-b-2 border-indigo-600 pb-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            Learn More About Me
          </button>
        </div>
        
        <div className="relative order-1 md:order-2">
          <div className="absolute inset-0 bg-indigo-500/5 dark:bg-indigo-500/10 blur-[80px] md:blur-[100px] rounded-full animate-pulse" />
          <div className="relative rounded-[32px] md:rounded-[40px] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl group bg-white">
             <img 
               src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800" 
               alt="Code Setup" 
               className="w-full aspect-square object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 dark:opacity-100"
             />
             <div className="absolute inset-0 bg-slate-900/5 dark:bg-slate-950/20 group-hover:bg-transparent transition-colors duration-500" />
          </div>
          {/* Floating UI Elements */}
          <div className="absolute -bottom-6 md:-bottom-10 -left-6 md:-left-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl hidden sm:block animate-bounce-slow max-w-[200px] md:max-w-none transition-colors">
             <div className="flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500/10 rounded-xl md:rounded-2xl flex items-center justify-center text-green-600 dark:text-green-500 shrink-0">
                   <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                   <div className="text-[12px] md:text-sm font-black text-slate-900 dark:text-white">Daily Code Commit</div>
                   <div className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase">Streak: 124 Days</div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
