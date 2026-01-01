
import React, { useMemo } from 'react';
import { User, Notification, ViewType, Post, Podcast } from '../types';
import { MOCK_POSTS, MOCK_PODCASTS } from '../constants';

interface DashboardProps {
  user: User;
  notifications: Notification[];
  onNavigate: (view: ViewType, data?: any) => void;
  onMarkRead: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, notifications, onNavigate, onMarkRead }) => {
  const favoritePosts = useMemo(() => 
    MOCK_POSTS.filter(p => user.favorites.posts.includes(p.id)), [user.favorites.posts]);
  
  const favoritePodcasts = useMemo(() => 
    MOCK_PODCASTS.filter(p => user.favorites.podcasts.includes(p.id)), [user.favorites.podcasts]);

  const recentNotifications = notifications.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 space-y-12 transition-colors">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 md:w-28 md:h-28 rounded-[24px] md:rounded-[32px] overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-2xl shrink-0 bg-white dark:bg-slate-900">
            <img src={user.avatar} className="w-full h-full object-cover" alt="" />
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white transition-colors">{user.name}</h1>
            <p className="text-slate-600 dark:text-slate-400 font-medium text-sm md:text-base max-w-md line-clamp-2 transition-colors">
              {user.bio || "Full-stack engineer and tech enthusiast exploring the DevPulse universe."}
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <button onClick={() => onNavigate('settings')} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95 shadow-sm">
            Edit Profile
          </button>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-10">
          {/* Favorites: Posts */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-3 transition-colors">
               <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Saved Insights</h2>
               <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{favoritePosts.length} Items</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
               {favoritePosts.length > 0 ? favoritePosts.map(post => (
                 <div 
                   key={post.id} 
                   onClick={() => onNavigate('article', post)}
                   className="group cursor-pointer bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-indigo-600 dark:hover:border-indigo-500/30 transition-all flex flex-col shadow-sm hover:shadow-xl dark:shadow-none"
                 >
                   <div className="aspect-video relative">
                     <img src={post.coverImage} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt="" />
                     <div className="absolute inset-0 bg-slate-950/20 dark:bg-slate-950/40" />
                   </div>
                   <div className="p-4 space-y-2">
                     <span className="text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{post.category}</span>
                     <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">{post.title}</h3>
                   </div>
                 </div>
               )) : (
                 <div className="col-span-2 py-12 bg-slate-100/50 dark:bg-slate-900/20 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center transition-colors">
                    <p className="text-slate-500 dark:text-slate-600 text-sm italic">You haven't saved any articles yet.</p>
                    <button onClick={() => onNavigate('blog')} className="mt-2 text-[10px] font-black text-indigo-600 dark:text-indigo-500 uppercase tracking-widest underline">Explore Blog</button>
                 </div>
               )}
            </div>
          </section>

          {/* Favorites: Podcasts */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-3 transition-colors">
               <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Saved Broadcasts</h2>
               <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{favoritePodcasts.length} Episodes</span>
            </div>
            <div className="space-y-3">
               {favoritePodcasts.length > 0 ? favoritePodcasts.map(ep => (
                 <div 
                   key={ep.id} 
                   onClick={() => onNavigate('podcasts')}
                   className="group cursor-pointer bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:border-indigo-600 dark:hover:border-indigo-500/30 transition-all shadow-sm hover:shadow-md dark:shadow-none"
                 >
                   <img src={ep.thumbnail} className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 object-cover shadow-sm" alt="" />
                   <div className="flex-grow min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">{ep.title}</h3>
                      <div className="flex items-center gap-2 text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase">
                        <span>{ep.series}</span>
                        <span className="w-1 h-1 bg-slate-200 dark:bg-slate-800 rounded-full" />
                        <span>{ep.duration}</span>
                      </div>
                   </div>
                   <svg className="w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-indigo-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                 </div>
               )) : (
                 <div className="py-12 bg-slate-100/50 dark:bg-slate-900/20 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center transition-colors">
                    <p className="text-slate-500 dark:text-slate-600 text-sm italic">No saved podcasts.</p>
                    <button onClick={() => onNavigate('podcasts')} className="mt-2 text-[10px] font-black text-indigo-600 dark:text-indigo-500 uppercase tracking-widest underline">Listen Now</button>
                 </div>
               )}
            </div>
          </section>
        </div>

        {/* Sidebar Column */}
        <aside className="space-y-10">
          <section className="bg-white dark:bg-slate-900/60 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl dark:shadow-none space-y-6 transition-colors">
             <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 transition-colors">Recent Activity</h3>
                <button onClick={onMarkRead} className="text-[8px] font-black text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white uppercase tracking-widest transition-colors">Mark all read</button>
             </div>
             <div className="space-y-4">
                {recentNotifications.length > 0 ? recentNotifications.map(n => (
                  <div key={n.id} className={`p-4 rounded-xl border transition-all ${n.isRead ? 'bg-slate-50 dark:bg-slate-950/40 border-slate-100 dark:border-slate-900 opacity-60 shadow-inner' : 'bg-indigo-50 dark:bg-indigo-600/5 border-indigo-100 dark:border-indigo-500/20 shadow-sm dark:shadow-indigo-600/5'}`}>
                     <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed transition-colors">{n.message}</p>
                     <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase mt-2 inline-block transition-colors">{n.date}</span>
                  </div>
                )) : (
                  <div className="text-center py-10 space-y-3">
                     <div className="w-12 h-12 bg-slate-50 dark:bg-slate-950 rounded-full flex items-center justify-center mx-auto text-slate-300 dark:text-slate-800 border border-slate-100 dark:border-slate-900 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                     </div>
                     <p className="text-[10px] text-slate-400 dark:text-slate-600 font-bold uppercase italic tracking-widest transition-colors">No recent notifications</p>
                  </div>
                )}
             </div>
             {notifications.length > 5 && (
                <button className="w-full py-3 text-[9px] font-black text-slate-500 uppercase tracking-widest hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">View All History</button>
             )}
          </section>

          <section className="bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-900/20 dark:to-slate-900 rounded-3xl p-6 border border-indigo-100 dark:border-indigo-500/10 space-y-4 shadow-sm transition-colors">
             <h3 className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 transition-colors">Pulse Stats</h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-slate-950/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 transition-colors shadow-sm dark:shadow-none">
                   <div className="text-xl font-black text-slate-900 dark:text-white transition-colors">{favoritePosts.length + favoritePodcasts.length}</div>
                   <div className="text-[8px] text-slate-500 font-black uppercase tracking-widest transition-colors">Bookmarks</div>
                </div>
                <div className="bg-white dark:bg-slate-950/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 transition-colors shadow-sm dark:shadow-none">
                   <div className="text-xl font-black text-slate-900 dark:text-white transition-colors">12</div>
                   <div className="text-[8px] text-slate-500 font-black uppercase tracking-widest transition-colors">Perspectives</div>
                </div>
             </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
