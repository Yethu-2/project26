
import React, { useState, useEffect, useRef } from 'react';
import { ViewType, Post, Podcast, Comment, InteractionState, User, Notification, AudioState } from './types';
import { MOCK_POSTS, MOCK_PODCASTS } from './constants';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Blog from './pages/Blog';
import Podcasts from './pages/Podcasts';
import ArticleDetail from './pages/ArticleDetail';
import About from './pages/About';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isPopupDismissed, setIsPopupDismissed] = useState(false);
  
  // Audio Global State
  const [audioState, setAudioState] = useState<AudioState>({
    currentEpisode: null,
    isPlaying: false,
    progress: 0,
    duration: 0
  });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('devpulse_theme');
    if (saved) return saved as 'light' | 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Auth & User State
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('devpulse_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed.favorites) parsed.favorites = { posts: [], podcasts: [] };
      return parsed;
    }
    return null;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('devpulse_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [interactions, setInteractions] = useState<Record<string, InteractionState>>(() => {
    const initial: Record<string, InteractionState> = {};
    MOCK_POSTS.forEach(p => {
      initial[p.id] = { 
        likes: p.likes, 
        comments: [
          {
            id: `c-${p.id}-1`,
            author: "Engineering Lead",
            content: "Excellent technical breakdown. Really appreciate the depth on this topic.",
            date: "1 day ago",
            likes: 5,
            replies: []
          }
        ] 
      };
    });
    MOCK_PODCASTS.forEach(ep => {
      initial[ep.id] = { likes: 12, comments: [] };
    });
    return initial;
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('devpulse_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (audioRef.current && audioState.currentEpisode) {
      if (audioState.isPlaying) {
        audioRef.current.play().catch(() => setAudioState(p => ({ ...p, isPlaying: false })));
      } else {
        audioRef.current.pause();
      }
    }
  }, [audioState.isPlaying, audioState.currentEpisode]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleNavigate = (view: ViewType, post?: Post) => {
    setCurrentView(view);
    if (post) {
      setSelectedPost(post);
    } else {
      setSelectedPost(null);
    }
    window.scrollTo(0, 0);
  };

  const handlePlayEpisode = (ep: Podcast) => {
    if (audioState.currentEpisode?.id === ep.id) {
      setAudioState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
    } else {
      setAudioState({ currentEpisode: ep, isPlaying: true, progress: 0, duration: 0 });
    }
  };

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
    setCurrentView('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('devpulse_user');
    setCurrentView('home');
  };

  const handleUpdateProfile = (updates: Partial<User>) => {
    if (!currentUser) return;
    setCurrentUser({ ...currentUser, ...updates });
  };

  const handleToggleFavorite = (type: 'posts' | 'podcasts', id: string) => {
    if (!currentUser) {
      setCurrentView('login');
      return;
    }
    const currentFavs = currentUser.favorites[type];
    const newFavs = currentFavs.includes(id) 
      ? currentFavs.filter(fid => fid !== id) 
      : [...currentFavs, id];

    setCurrentUser({
      ...currentUser,
      favorites: {
        ...currentUser.favorites,
        [type]: newFavs
      }
    });
  };

  const handleLike = (id: string) => {
    if (!currentUser) {
      setCurrentView('login');
      return;
    }
    setInteractions(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        likes: prev[id].likes + 1
      }
    }));
  };

  const handleLikeComment = (contentId: string, commentId: string) => {
    if (!currentUser) {
      setCurrentView('login');
      return;
    }
    setInteractions(prev => {
      const current = prev[contentId];
      if (!current) return prev;

      const updateComments = (comments: Comment[]): Comment[] => {
        return comments.map(c => {
          if (c.id === commentId) {
            return { ...c, likes: c.likes + 1 };
          }
          if (c.replies && c.replies.length > 0) {
            return { ...c, replies: updateComments(c.replies) };
          }
          return c;
        });
      };

      return {
        ...prev,
        [contentId]: {
          ...current,
          comments: updateComments(current.comments)
        }
      };
    });
  };

  const handleAddComment = (id: string, commentText: string, parentId?: string) => {
    if (!currentUser) {
      setCurrentView('login');
      return;
    }
    const newComment: Comment = {
      id: Date.now().toString(),
      author: currentUser.name,
      content: commentText,
      date: "Just now",
      likes: 0,
      replies: [],
      parentId
    };

    setInteractions(prev => {
      const current = prev[id] || { likes: 0, comments: [] };
      if (parentId) {
        const parentComment = current.comments.find(c => c.id === parentId);
        if (parentComment && parentComment.author !== currentUser.name) {
          const newNotif: Notification = {
            id: Date.now().toString(),
            type: 'reply',
            message: `${currentUser.name} replied to your perspective on ${MOCK_POSTS.find(p => p.id === id)?.title || 'a podcast'}.`,
            date: 'Just now',
            isRead: false,
            link: { view: 'article', id }
          };
          setNotifications(prevNotifs => [newNotif, ...prevNotifs]);
        }

        const updatedComments = current.comments.map(c => {
          if (c.id === parentId) {
            return { ...c, replies: [newComment, ...c.replies] };
          }
          return c;
        });
        return { ...prev, [id]: { ...current, comments: updatedComments } };
      } else {
        return { ...prev, [id]: { ...current, comments: [newComment, ...current.comments] } };
      }
    });
  };

  const handleMarkNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Home latestPosts={MOCK_POSTS.slice(0, 3)} onNavigate={handleNavigate} />;
      case 'blog':
        return (
          <Blog 
            posts={MOCK_POSTS} 
            interactions={interactions}
            onNavigate={handleNavigate} 
            onLike={handleLike}
          />
        );
      case 'podcasts':
        return (
          <Podcasts 
            episodes={MOCK_PODCASTS} 
            interactions={interactions}
            onLike={handleLike}
            onComment={handleAddComment}
            onLikeComment={handleLikeComment}
            user={currentUser}
            onToggleFavorite={(id) => handleToggleFavorite('podcasts', id)}
            audioState={audioState}
            onPlayEpisode={handlePlayEpisode}
          />
        );
      case 'article':
        return selectedPost ? (
          <ArticleDetail 
            post={selectedPost} 
            interactions={interactions[selectedPost.id]}
            onLike={() => handleLike(selectedPost.id)}
            onComment={(txt, pid) => handleAddComment(selectedPost.id, txt, pid)}
            onLikeComment={(cid) => handleLikeComment(selectedPost.id, cid)}
            onNavigate={handleNavigate}
            user={currentUser}
            onToggleFavorite={() => handleToggleFavorite('posts', selectedPost.id)}
          />
        ) : <Home latestPosts={MOCK_POSTS.slice(0, 3)} onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'login':
      case 'register':
        return (
          <Auth 
            initialMode={currentView as 'login' | 'register'} 
            onAuthSuccess={handleAuthSuccess}
            onSwitchMode={(mode) => setCurrentView(mode)}
          />
        );
      case 'dashboard':
        return currentUser ? (
          <Dashboard 
            user={currentUser} 
            notifications={notifications} 
            onNavigate={handleNavigate}
            onMarkRead={handleMarkNotificationsRead}
          />
        ) : <Auth initialMode="login" onAuthSuccess={handleAuthSuccess} onSwitchMode={v => setCurrentView(v)} />;
      case 'settings':
        return currentUser ? (
          <Settings user={currentUser} onUpdateProfile={handleUpdateProfile} />
        ) : <Auth initialMode="login" onAuthSuccess={handleAuthSuccess} onSwitchMode={v => setCurrentView(v)} />;
      default:
        return <Home latestPosts={MOCK_POSTS.slice(0, 3)} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar 
        currentView={currentView} 
        onNavigate={handleNavigate} 
        user={currentUser} 
        onLogout={handleLogout}
        notifications={notifications}
        onMarkNotificationsRead={handleMarkNotificationsRead}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      
      <main className="flex-grow pt-16 md:pt-20">
        {renderContent()}
      </main>

      {/* Persistent Global Player */}
      {audioState.currentEpisode && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 p-3 md:p-4 shadow-2xl animate-fade-in-up">
           <audio 
              ref={audioRef} 
              src={audioState.currentEpisode.audioUrl}
              onTimeUpdate={() => setAudioState(p => ({ ...p, progress: audioRef.current?.currentTime || 0 }))}
              onLoadedMetadata={() => setAudioState(p => ({ ...p, duration: audioRef.current?.duration || 0 }))}
              onEnded={() => setAudioState(p => ({ ...p, isPlaying: false }))}
           />
           <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 md:gap-4 overflow-hidden min-w-0">
                 <img src={audioState.currentEpisode.thumbnail} className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover shrink-0" alt="" />
                 <div className="min-w-0">
                    <h4 className="text-[11px] md:text-sm font-black text-slate-900 dark:text-white truncate">{audioState.currentEpisode.title}</h4>
                    <p className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest truncate">{audioState.currentEpisode.series}</p>
                 </div>
              </div>
              
              <div className="flex items-center gap-4 md:gap-6">
                 <button 
                  onClick={() => setAudioState(p => ({ ...p, isPlaying: !p.isPlaying }))}
                  className="w-10 h-10 md:w-12 md:h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg active:scale-95 transition-all"
                 >
                    {audioState.isPlaying ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                    ) : (
                      <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    )}
                 </button>
                 <button onClick={() => setAudioState({ ...audioState, currentEpisode: null })} className="text-slate-400 hover:text-slate-900 dark:hover:text-white p-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
           </div>
           {/* Slim progress bar */}
           <div className="absolute top-0 left-0 right-0 h-0.5 bg-slate-100 dark:bg-slate-800">
              <div 
                className="h-full bg-indigo-600 transition-all duration-100 ease-linear"
                style={{ width: `${(audioState.progress / audioState.duration) * 100}%` }}
              />
           </div>
        </div>
      )}

      {!isSubscribed && !isPopupDismissed && (
        <div className={`fixed ${audioState.currentEpisode ? 'bottom-20 md:bottom-24' : 'bottom-4'} right-4 z-40 max-w-[calc(100vw-2rem)] sm:max-w-sm w-full transition-all duration-500 animate-fade-in-up`}>
           <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-5 md:p-6 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] border border-indigo-400/30 relative overflow-hidden">
              <button 
                onClick={() => setIsPopupDismissed(true)}
                className="absolute top-2 right-2 p-2 text-white/50 hover:text-white transition-colors z-10"
                aria-label="Close"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[50px] rounded-full -mr-16 -mt-16" />
              <h3 className="text-base md:text-lg font-black mb-1 text-white uppercase tracking-wider">Join the Pulse</h3>
              <p className="text-xs text-indigo-100 mb-4 opacity-90 leading-relaxed">Tech updates & podcast alerts in your inbox.</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="name@email.com" 
                  className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs w-full text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
                <button 
                  onClick={() => setIsSubscribed(true)}
                  className="bg-white text-indigo-600 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-50 transition-colors shadow-lg active:scale-95"
                >
                  Join
                </button>
              </div>
           </div>
        </div>
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
