
import React, { useState } from 'react';
import { ViewType, User, Notification } from '../types';

interface NavbarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  user: User | null;
  onLogout: () => void;
  notifications: Notification[];
  onMarkNotificationsRead: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  currentView, 
  onNavigate, 
  user, 
  onLogout, 
  notifications, 
  onMarkNotificationsRead,
  theme,
  onToggleTheme
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;
  
  const navItems: { label: string, view: ViewType }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Blog', view: 'blog' },
    { label: 'Podcasts', view: 'podcasts' },
  ];

  const handleNavClick = (view: ViewType) => {
    onNavigate(view);
    setIsMenuOpen(false);
    setIsProfileOpen(false);
    setIsNotifOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold italic text-white shadow-lg shadow-indigo-500/20 text-sm md:text-base">
              D
            </div>
            <span className="text-lg md:text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-400 dark:from-white dark:to-slate-400">
              DEVPULSE
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`text-sm font-medium transition-colors hover:text-indigo-500 relative py-1 ${
                  currentView === item.view ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
                {currentView === item.view && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 dark:bg-indigo-500 rounded-full" />
                )}
              </button>
            ))}

            <div className="flex items-center gap-4">
              {/* Theme Toggle */}
              <button 
                onClick={onToggleTheme}
                className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-full transition-all"
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                )}
              </button>

              {user && (
                <div className="relative">
                  <button 
                    onClick={() => { setIsNotifOpen(!isNotifOpen); if(!isNotifOpen) onMarkNotificationsRead(); }}
                    className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-full transition-all relative"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                    {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-indigo-500 border-2 border-white dark:border-slate-950 rounded-full" />}
                  </button>

                  {isNotifOpen && (
                    <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl py-2 z-50 animate-fade-in-up">
                      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white">Notifications</span>
                        <span className="text-[9px] text-slate-500 font-bold uppercase">{notifications.length} Total</span>
                      </div>
                      <div className="max-h-80 overflow-y-auto custom-scrollbar">
                        {notifications.length > 0 ? notifications.map(n => (
                          <div 
                            key={n.id} 
                            onClick={() => { handleNavClick('dashboard'); }}
                            className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer border-b border-slate-100 dark:border-slate-800/50 last:border-0"
                          >
                            <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-snug">{n.message}</p>
                            <span className="text-[8px] text-slate-500 font-bold uppercase mt-1 inline-block">{n.date}</span>
                          </div>
                        )) : (
                          <div className="px-4 py-8 text-center text-slate-400 text-[11px] italic">No new alerts.</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full pl-1.5 pr-4 py-1.5 hover:border-indigo-500 transition-all"
                  >
                    <img src={user.avatar} className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 object-cover" alt="" />
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{user.name.split(' ')[0]}</span>
                    <svg className={`w-3 h-3 text-slate-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl py-2 z-50 animate-fade-in-up">
                      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 mb-2 text-slate-700 dark:text-slate-300">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Signed in as</p>
                        <p className="text-xs font-bold truncate">{user.email}</p>
                      </div>
                      <button onClick={() => handleNavClick('dashboard')} className="w-full text-left px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2">
                        Dashboard
                      </button>
                      <button onClick={() => handleNavClick('settings')} className="w-full text-left px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2">
                        Settings
                      </button>
                      <div className="border-t border-slate-100 dark:border-slate-800 mt-2 pt-2">
                        <button 
                          onClick={() => { onLogout(); setIsProfileOpen(false); }}
                          className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors font-bold"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => handleNavClick('login')}
                    className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-indigo-600 transition-colors"
                  >
                    Log In
                  </button>
                  <button 
                    onClick={() => handleNavClick('register')}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg active:scale-95"
                  >
                    Get Started
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="md:hidden flex items-center gap-2">
             <button 
                onClick={onToggleTheme}
                className="p-2 text-slate-500 dark:text-slate-400"
              >
                {theme === 'light' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                )}
              </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 dark:text-slate-300 p-2 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-colors"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 ${isMenuOpen ? 'max-h-[600px]' : 'max-h-0'}`}>
        <div className="px-4 py-6 space-y-2">
          {user && (
            <div className="flex items-center gap-4 px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-2xl mb-4 border border-slate-200 dark:border-slate-800">
              <img src={user.avatar} className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 object-cover" alt="" />
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase truncate">{user.email}</p>
              </div>
            </div>
          )}
          
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => handleNavClick(item.view)}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all ${
                currentView === item.view ? 'bg-indigo-600/10 text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-900 space-y-3">
            {user ? (
              <button 
                onClick={onLogout}
                className="w-full bg-red-50 text-red-500 border border-red-100 px-6 py-4 rounded-xl font-bold transition-all"
              >
                Logout Account
              </button>
            ) : (
              <>
                <button 
                  onClick={() => handleNavClick('login')}
                  className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white px-6 py-4 rounded-xl font-bold transition-all border border-slate-200 dark:border-slate-800"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => handleNavClick('register')}
                  className="w-full bg-indigo-600 text-white px-6 py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20"
                >
                  Create Free Account
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
