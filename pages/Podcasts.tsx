
import React, { useState, useMemo } from 'react';
import { Podcast, InteractionState, User, AudioState } from '../types';
import { gemini } from '../services/geminiService';

interface PodcastsProps {
  episodes: Podcast[];
  interactions: Record<string, InteractionState>;
  onLike: (id: string) => void;
  onComment: (id: string, text: string) => void;
  onLikeComment: (contentId: string, commentId: string) => void;
  user: User | null;
  onToggleFavorite: (id: string) => void;
  audioState: AudioState;
  onPlayEpisode: (ep: Podcast) => void;
}

const EPISODES_PER_PAGE = 8;

const Podcasts: React.FC<PodcastsProps> = ({ 
  episodes, 
  interactions, 
  onLike, 
  onComment, 
  onLikeComment, 
  user, 
  onToggleFavorite,
  audioState,
  onPlayEpisode
}) => {
  const currentEp = audioState.currentEpisode || episodes[0];
  const [newComment, setNewComment] = useState("");
  const [activeTab, setActiveTab] = useState<'details' | 'transcript' | 'comments'>('details');
  const [aiHighlights, setAiHighlights] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeries, setSelectedSeries] = useState<string>("All Series");
  const [visibleCount, setVisibleCount] = useState(EPISODES_PER_PAGE);

  const currentStats = interactions[currentEp.id] || { likes: 0, comments: [] };
  const isFavorited = user?.favorites.podcasts.includes(currentEp.id) || false;

  const allSeries = useMemo(() => ["All Series", ...new Set(episodes.map(ep => ep.series))], [episodes]);

  const filteredEpisodes = useMemo(() => {
    return episodes.filter(ep => {
      const matchesSearch = ep.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            ep.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSeries = selectedSeries === "All Series" || ep.series === selectedSeries;
      return matchesSearch && matchesSeries;
    });
  }, [episodes, searchQuery, selectedSeries]);

  const paginatedEpisodes = useMemo(() => {
    return filteredEpisodes.slice(0, visibleCount);
  }, [filteredEpisodes, visibleCount]);

  const groupedEpisodes = useMemo(() => {
    return paginatedEpisodes.reduce((acc, ep) => {
      const key = `${ep.series} - Season ${ep.season}`;
      if (!acc[key]) acc[key] = [];
      acc[key].push(ep);
      return acc;
    }, {} as Record<string, Podcast[]>);
  }, [paginatedEpisodes]);

  const formatTime = (seconds: number) => {
    if (!isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAiHighlights = async () => {
    if (!currentEp.transcript) return;
    setIsSummarizing(true);
    const transcriptText = currentEp.transcript.map(l => l.text).join(" ");
    try {
      const summary = await gemini.summarizeArticle(`Podcast: ${currentEp.title}`, transcriptText);
      setAiHighlights(summary);
    } catch (e) {
      setAiHighlights("Could not generate AI highlights.");
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12 space-y-8 md:space-y-12 transition-colors">
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-8 space-y-6 md:space-y-8 order-1">
          <div className="relative overflow-hidden bg-white dark:bg-slate-900 rounded-[32px] md:rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-10 lg:p-12 transition-colors duration-300">
            <div className="relative flex flex-col md:flex-row gap-8 items-center md:items-start lg:items-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 shrink-0">
                <div className="w-full h-full rounded-[24px] md:rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 relative z-10">
                   <img src={currentEp.thumbnail} className="w-full h-full object-cover" alt="" />
                </div>
              </div>

              <div className="flex-grow space-y-6 text-center md:text-left w-full">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start">
                    <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full text-[9px] font-black uppercase tracking-widest border border-indigo-100 dark:border-indigo-500/20">
                      {currentEp.series} • S{currentEp.season} E{currentEp.epNumber}
                    </span>
                    <span className="text-slate-400 dark:text-slate-600 text-[10px] font-bold uppercase tracking-widest">{currentEp.date}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-tight">{currentEp.title}</h1>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-medium leading-relaxed line-clamp-2 max-w-2xl">{currentEp.description}</p>
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6 pt-2">
                  <button 
                    onClick={() => onPlayEpisode(currentEp)}
                    className="w-14 h-14 md:w-16 md:h-16 bg-slate-900 dark:bg-white rounded-full flex items-center justify-center text-white dark:text-slate-950 shadow-xl hover:scale-105 active:scale-95 transition-all"
                  >
                    {(audioState.isPlaying && audioState.currentEpisode?.id === currentEp.id) ? (
                      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                    ) : (
                      <svg className="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    )}
                  </button>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onLike(currentEp.id)}
                      className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950/50 px-5 md:px-6 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 hover:text-pink-600 dark:hover:text-pink-500 transition-all shadow-sm active:scale-110"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" /></svg>
                      <span className="text-[10px] md:text-xs font-black">{currentStats.likes}</span>
                    </button>
                    <button 
                      onClick={() => onToggleFavorite(currentEp.id)}
                      className={`flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-2xl border transition-all shadow-sm ${isFavorited ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400'}`}
                    >
                      <svg className="w-5 h-5" fill={isFavorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900/40 rounded-[28px] md:rounded-[32px] border border-slate-200 dark:border-slate-800/60 overflow-hidden flex flex-col shadow-xl dark:shadow-none">
            <div className="flex border-b border-slate-100 dark:border-slate-800 p-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
              {(['details', 'transcript', 'comments'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-grow md:flex-initial md:px-12 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="p-6 md:p-8 flex-grow transition-colors">
              {activeTab === 'details' && (
                <div className="space-y-6 md:space-y-8 animate-fade-in">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Show Notes</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">{currentEp.description}</p>
                  </div>
                  <div className="p-5 md:p-6 bg-indigo-50 dark:bg-indigo-600/5 rounded-2xl border border-indigo-100 dark:border-indigo-500/20 space-y-4 shadow-sm transition-colors">
                     <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <h4 className="text-[11px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">AI Intelligence Report</h4>
                        <button 
                          onClick={handleAiHighlights}
                          disabled={isSummarizing}
                          className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-500 hover:text-indigo-800 dark:hover:text-indigo-400 disabled:opacity-50"
                        >
                          {isSummarizing ? "Processing..." : aiHighlights ? "Refresh Report" : "Extract Highlights"}
                        </button>
                     </div>
                     {aiHighlights ? (
                        <div className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line prose dark:prose-invert prose-xs max-w-none transition-colors">
                           {aiHighlights}
                        </div>
                     ) : (
                        <p className="text-[11px] text-slate-500 italic">Generate an instant breakdown of the key concepts discussed in this episode.</p>
                     )}
                  </div>
                </div>
              )}

              {activeTab === 'transcript' && (
                <div className="space-y-5 md:space-y-6 animate-fade-in max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {currentEp.transcript ? currentEp.transcript.map((line, idx) => {
                    const isActive = audioState.currentEpisode?.id === currentEp.id && audioState.progress >= line.time && (idx === currentEp.transcript!.length - 1 || audioState.progress < currentEp.transcript![idx + 1].time);
                    return (
                      <div 
                        key={idx} 
                        className={`flex gap-4 md:gap-6 p-3 md:p-4 rounded-2xl transition-all ${isActive ? 'bg-indigo-50 dark:bg-indigo-600/10 border-l-4 border-indigo-600 dark:border-indigo-500 shadow-sm' : 'border-l-4 border-transparent'}`}
                      >
                        <span className={`text-[9px] md:text-[10px] font-bold mono shrink-0 pt-1 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-300 dark:text-slate-600'}`}>
                          {formatTime(line.time)}
                        </span>
                        <p className={`text-xs md:text-sm leading-relaxed transition-colors ${isActive ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-500 dark:text-slate-400'}`}>
                          {line.text}
                        </p>
                      </div>
                    );
                  }) : (
                    <div className="text-center py-20 text-slate-400 text-sm italic">No transcript available for this recording.</div>
                  )}
                </div>
              )}

              {activeTab === 'comments' && (
                <div className="space-y-6 md:space-y-8 animate-fade-in">
                   <form onSubmit={(e) => { e.preventDefault(); if(newComment.trim()) { onComment(currentEp.id, newComment); setNewComment(""); } }} className="flex flex-col sm:flex-row gap-3">
                      <input 
                        type="text" value={newComment} onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Contribute to the discussion..."
                        className="flex-grow bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-600 text-slate-900 dark:text-white shadow-sm transition-colors"
                      />
                      <button className="bg-indigo-600 px-6 py-3 rounded-xl font-bold text-sm text-white hover:bg-indigo-500 shadow-lg active:scale-95 transition-all">Post</button>
                   </form>
                   <div className="space-y-5">
                      {currentStats.comments.length > 0 ? currentStats.comments.map(c => (
                        <div key={c.id} className="flex gap-3 md:gap-4 group">
                          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400 uppercase text-[10px] shadow-sm">
                            {c.author.charAt(0)}
                          </div>
                          <div className="flex-grow">
                             <div className="flex items-center gap-2">
                                <span className="font-bold text-xs md:text-sm text-slate-900 dark:text-white">{c.author}</span>
                                <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase font-bold">{c.date}</span>
                             </div>
                             <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm mt-1 transition-colors">{c.content}</p>
                             <button onClick={() => onLikeComment(currentEp.id, c.id)} className="mt-2 text-[9px] font-black uppercase text-slate-400 dark:text-slate-600 hover:text-pink-600 dark:hover:text-pink-500 flex items-center gap-1.5 transition-colors">
                               <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" /></svg>
                               Upvote ({c.likes})
                             </button>
                          </div>
                        </div>
                      )) : <p className="text-center text-slate-400 dark:text-slate-500 py-10 italic text-sm transition-colors">Be the first to share your engineering perspective.</p>}
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6 order-2">
          <div className="bg-white dark:bg-slate-900 rounded-[28px] md:rounded-3xl p-5 md:p-6 border border-slate-200 dark:border-slate-800 space-y-6 shadow-xl dark:shadow-none lg:sticky lg:top-24 transition-colors">
             <div className="space-y-5">
                <div className="flex items-center justify-between">
                   <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">Show Archive</h2>
                   <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{filteredEpisodes.length} Hits</span>
                </div>
                
                <div className="space-y-4">
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Search episodes..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-10 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-white shadow-inner transition-colors"
                    />
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide whitespace-nowrap -mx-1 px-1">
                     {allSeries.map(series => (
                       <button
                         key={series}
                         onClick={() => { setSelectedSeries(series); setVisibleCount(EPISODES_PER_PAGE); }}
                         className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all shrink-0 ${selectedSeries === series ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-500 border border-slate-200 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white'}`}
                       >
                         {series}
                       </button>
                     ))}
                  </div>
                </div>
             </div>

             <div className="space-y-8 max-h-[500px] lg:max-h-[60vh] overflow-y-auto pr-1 custom-scrollbar">
                {Object.entries(groupedEpisodes).map(([group, groupEpisodes]) => (
                  <div key={group} className="space-y-3">
                    <div className="sticky top-0 bg-white dark:bg-slate-900 py-2 z-10 border-b border-slate-100 dark:border-slate-800 mb-2 transition-colors">
                       <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">{group}</h3>
                    </div>
                    <div className="space-y-2.5">
                      {groupEpisodes.map(ep => (
                        <button
                          key={ep.id}
                          onClick={() => onPlayEpisode(ep)}
                          className={`w-full text-left p-3 rounded-2xl border transition-all flex gap-4 items-center group relative overflow-hidden shadow-sm ${audioState.currentEpisode?.id === ep.id ? 'bg-indigo-50 dark:bg-indigo-600/10 border-indigo-200 dark:border-indigo-500/50' : 'bg-white dark:bg-slate-950 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                        >
                          <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-slate-100 dark:border-slate-800 shadow-sm">
                            <img src={ep.thumbnail} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                          </div>
                          <div className="overflow-hidden space-y-1">
                            <h4 className={`font-bold text-xs truncate transition-colors ${audioState.currentEpisode?.id === ep.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-800 dark:text-slate-200'}`}>{ep.title}</h4>
                            <div className="flex gap-2 items-center text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase">
                              <span>{ep.duration}</span>
                              <span className="w-1 h-1 bg-slate-200 dark:bg-slate-800 rounded-full" />
                              <span>EP {ep.epNumber}</span>
                            </div>
                          </div>
                          {audioState.currentEpisode?.id === ep.id && audioState.isPlaying && (
                             <div className="absolute right-4 flex items-end gap-0.5 h-3">
                               <div className="w-0.5 bg-indigo-500 animate-[bounce_0.6s_infinite]" />
                               <div className="w-0.5 bg-indigo-500 animate-[bounce_0.8s_infinite]" />
                               <div className="w-0.5 bg-indigo-500 animate-[bounce_0.5s_infinite]" />
                             </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Podcasts;
