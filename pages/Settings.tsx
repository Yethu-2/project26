
import React, { useState } from 'react';
import { User } from '../types';

interface SettingsProps {
  user: User;
  onUpdateProfile: (updates: Partial<User>) => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdateProfile }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    bio: user.bio || '',
    avatar: user.avatar || ''
  });
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('saving');
    setTimeout(() => {
      onUpdateProfile(formData);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const avatars = [
    `https://i.pravatar.cc/150?u=${user.email}-1`,
    `https://i.pravatar.cc/150?u=${user.email}-2`,
    `https://i.pravatar.cc/150?u=${user.email}-3`,
    `https://i.pravatar.cc/150?u=${user.email}-4`
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 space-y-12 transition-colors">
      <header className="space-y-4">
         <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white transition-colors">Account Settings</h1>
         <p className="text-slate-600 dark:text-slate-400 font-medium transition-colors">Customize your DevPulse profile and platform preferences.</p>
      </header>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-1 space-y-8">
           <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1 transition-colors">Profile Avatar</label>
              <div className="relative group">
                 <div className="w-32 h-32 rounded-3xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-2xl mx-auto bg-white dark:bg-slate-900 transition-colors">
                    <img src={formData.avatar} className="w-full h-full object-cover" alt="" />
                 </div>
              </div>
              <div className="flex justify-center gap-3">
                 {avatars.map(av => (
                   <button 
                    key={av} 
                    type="button"
                    onClick={() => setFormData({ ...formData, avatar: av })}
                    className={`w-10 h-10 rounded-xl overflow-hidden border-2 transition-all shadow-sm ${formData.avatar === av ? 'border-indigo-600 scale-110' : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'}`}
                   >
                     <img src={av} className="w-full h-full object-cover" alt="" />
                   </button>
                 ))}
              </div>
           </div>
        </div>

        <div className="md:col-span-2 space-y-8">
           <div className="bg-white dark:bg-slate-900/40 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-xl dark:shadow-none transition-colors">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1 transition-colors">Public Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all text-slate-900 dark:text-slate-200 shadow-inner"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1 transition-colors">Email (Private)</label>
                <input 
                  type="email" 
                  value={formData.email}
                  disabled
                  className="w-full bg-slate-100 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-900 rounded-xl px-4 py-3 text-sm text-slate-400 dark:text-slate-600 cursor-not-allowed transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1 transition-colors">Short Bio</label>
                <textarea 
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={4}
                  placeholder="Tell the community about your stack and interests..."
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all text-slate-900 dark:text-slate-200 shadow-inner"
                />
              </div>

              <div className="pt-4 flex items-center justify-between">
                 {saveStatus === 'saved' && (
                   <span className="text-green-600 dark:text-green-500 text-[10px] font-black uppercase tracking-widest animate-fade-in flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                      Changes applied
                   </span>
                 )}
                 <div className="ml-auto">
                    <button 
                      type="submit"
                      disabled={saveStatus === 'saving'}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 disabled:opacity-50"
                    >
                      {saveStatus === 'saving' ? 'Updating...' : 'Save Profile'}
                    </button>
                 </div>
              </div>
           </div>

           <div className="bg-red-50 dark:bg-red-500/5 p-8 rounded-3xl border border-red-100 dark:border-red-500/10 space-y-4 transition-colors">
              <h3 className="text-xs font-black uppercase tracking-widest text-red-600 dark:text-red-400 transition-colors">Danger Zone</h3>
              <p className="text-[11px] text-slate-600 dark:text-slate-500 font-medium transition-colors">Permanently delete your DevPulse account and all your data. This action cannot be undone.</p>
              <button className="text-[10px] font-black text-red-600 dark:text-red-400 uppercase tracking-widest border border-red-200 dark:border-red-500/30 px-6 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">Deactivate Account</button>
           </div>
        </div>
      </form>
    </div>
  );
};

export default Settings;
