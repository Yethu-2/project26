
import React, { useState } from 'react';
import { ViewType, User } from '../types';

interface AuthProps {
  initialMode: 'login' | 'register';
  onAuthSuccess: (user: User) => void;
  onSwitchMode: (mode: 'login' | 'register') => void;
}

const Auth: React.FC<AuthProps> = ({ initialMode, onAuthSuccess, onSwitchMode }) => {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API delay
    setTimeout(() => {
      if (isLogin) {
        if (formData.email && formData.password) {
          onAuthSuccess({
            id: 'u1',
            name: formData.name || 'Alex Engineer',
            email: formData.email,
            avatar: `https://i.pravatar.cc/150?u=${formData.email}`,
            favorites: { posts: [], podcasts: [] }
          });
        } else {
          setError('Please fill in all fields.');
        }
      } else {
        if (formData.name && formData.email && formData.password) {
          onAuthSuccess({
            id: 'u2',
            name: formData.name,
            email: formData.email,
            avatar: `https://i.pravatar.cc/150?u=${formData.email}`,
            favorites: { posts: [], podcasts: [] }
          });
        } else {
          setError('Registration requires all fields.');
        }
      }
      setIsLoading(false);
    }, 800);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    onSwitchMode(!isLogin ? 'login' : 'register');
    setError('');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 transition-colors">
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/5 dark:bg-indigo-600/10 blur-[120px] rounded-full animate-pulse transition-colors" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/5 dark:bg-purple-600/10 blur-[120px] rounded-full animate-pulse delay-700 transition-colors" />
      </div>

      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-[32px] p-8 md:p-10 shadow-2xl relative overflow-hidden transition-all duration-300">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600" />
          
          <div className="text-center space-y-3 mb-8">
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white transition-colors">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium transition-colors">
              {isLogin ? 'Join the conversation in the DevPulse community.' : 'Start sharing your engineering journey today.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs py-3 px-4 rounded-xl font-bold text-center">
                {error}
              </div>
            )}

            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-1 transition-colors">Full Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all text-slate-900 dark:text-white shadow-inner"
                  placeholder="John Doe"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-1 transition-colors">Email Address</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all text-slate-900 dark:text-white shadow-inner"
                placeholder="name@company.com"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-1 transition-colors">Password</label>
                {isLogin && <button type="button" className="text-[9px] font-black text-indigo-600 dark:text-indigo-500 uppercase tracking-widest">Forgot?</button>}
              </div>
              <input 
                type="password" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all text-slate-900 dark:text-white shadow-inner"
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-black uppercase text-xs tracking-widest shadow-lg shadow-indigo-600/20 transition-all active:scale-95 disabled:opacity-50"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : isLogin ? 'Login to Account' : 'Register Account'}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800/50 text-center transition-colors">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={toggleMode}
                className="ml-2 text-indigo-600 dark:text-indigo-500 font-bold hover:text-indigo-700 dark:hover:text-indigo-400"
              >
                {isLogin ? 'Create one now' : 'Login here'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
