
import React, { useState, useMemo, useEffect } from 'react';
import { Post, ViewType, InteractionState } from '../types';
import { downloadRssFeed } from '../services/rssService';

interface BlogProps {
  posts: Post[];
  interactions: Record<string, InteractionState>;
  onNavigate: (view: ViewType, post: Post) => void;
  onLike: (postId: string) => void;
}

const POSTS_PER_PAGE = 4;

const Blog: React.FC<BlogProps> = ({ posts, interactions, onNavigate, onLike }) => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [currentPage, setCurrentPage] = useState(1);
  
  const categories = ['All', ...new Set(posts.map(p => p.category))];

  // Helper function to highlight search matches
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) => 
          part.toLowerCase() === query.toLowerCase() 
            ? <mark key={i} className="bg-indigo-500/20 dark:bg-indigo-500/40 text-indigo-700 dark:text-indigo-100 rounded-sm px-0.5 border-b border-indigo-400/50">{part}</mark> 
            : part
        )}
      </>
    );
  };

  const filteredAndSortedPosts = useMemo(() => {
    let result = posts.filter(post => {
      const matchesFilter = filter === 'All' || post.category === filter;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });

    // Sorting logic
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [posts, filter, searchQuery, sortOrder]);

  const totalPages = Math.ceil(filteredAndSortedPosts.length / POSTS_PER_PAGE);
  
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredAndSortedPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredAndSortedPosts, currentPage]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchQuery, sortOrder]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSearchQuery("");
    setFilter("All");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-6">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white transition-colors">Engineering Blog</h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg transition-colors">Tutorials, opinion pieces, and engineering breakthroughs from the frontlines of IT.</p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <div className="relative flex-grow max-w-md w-full">
            <input 
              type="text" 
              placeholder="Filter by title or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-12 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder-slate-400 shadow-sm transition-all"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors bg-slate-100 dark:bg-slate-800 rounded-full"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            )}
          </div>
          <button 
            onClick={() => downloadRssFeed(posts)}
            className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-500/50 hover:text-orange-600 dark:hover:text-orange-500 px-6 py-4 rounded-2xl transition-all group shadow-sm shrink-0"
            title="Download RSS Feed"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6.503 20.752c0 1.794-1.456 3.248-3.251 3.248-1.796 0-3.252-1.454-3.252-3.248 0-1.797 1.456-3.252 3.252-3.252 1.795.001 3.251 1.456 3.251 3.252zm-6.503-12.572v4.811c6.05.062 10.96 4.966 11.022 11.009h4.817c-.062-8.71-7.118-15.758-15.839-15.82zm0-8.18v4.831c10.555.062 19.121 8.627 19.183 19.171h4.817c-.062-13.209-10.778-23.923-24-24.002z"/></svg>
            <span className="font-bold text-sm uppercase tracking-widest">RSS</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between border-y border-slate-200 dark:border-slate-800/50 py-8">
        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all ${
                filter === cat 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-indigo-600 dark:hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Sort:</span>
          <div className="bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 flex gap-1">
            <button 
              onClick={() => setSortOrder('newest')}
              className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${sortOrder === 'newest' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'}`}
            >
              Newest
            </button>
            <button 
              onClick={() => setSortOrder('oldest')}
              className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${sortOrder === 'oldest' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'}`}
            >
              Oldest
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center px-4">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
          {searchQuery ? (
            <>Search Results for "<span className="text-indigo-600 dark:text-indigo-400">{searchQuery}</span>" — </>
          ) : null}
          Found {filteredAndSortedPosts.length} Articles • Page {currentPage} of {Math.max(1, totalPages)}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 max-w-4xl mx-auto min-h-[600px]">
        {paginatedPosts.length > 0 ? paginatedPosts.map(post => {
          const stats = interactions[post.id] || { likes: 0, comments: [] };
          return (
            <article 
              key={post.id}
              className="bg-white dark:bg-slate-900/40 rounded-[32px] p-6 md:p-8 border border-slate-200 dark:border-slate-800/60 hover:border-indigo-600 dark:hover:border-indigo-500/30 transition-all group shadow-xl hover:shadow-2xl dark:shadow-none relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-[280px] shrink-0">
                  <div className="overflow-hidden rounded-[24px] aspect-[4/3] border border-slate-200 dark:border-slate-800 shadow-lg cursor-pointer" onClick={() => onNavigate('article', post)}>
                    <img src={post.coverImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                  </div>
                </div>
                <div className="flex-grow space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                       <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest rounded-lg border border-indigo-100 dark:border-indigo-500/20">{post.category}</span>
                       <span className="text-xs text-slate-300 dark:text-slate-600 font-bold">•</span>
                       <span className="text-[10px] text-slate-500 dark:text-slate-500 font-black uppercase tracking-widest">{post.readTime}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest font-mono">{post.date}</span>
                  </div>
                  <h2 
                    className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors leading-tight"
                    onClick={() => onNavigate('article', post)}
                  >
                    {highlightText(post.title, searchQuery)}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed font-medium transition-colors">
                    {highlightText(post.excerpt, searchQuery)}
                  </p>
                  
                  <div className="flex items-center gap-8 pt-4 border-t border-slate-100 dark:border-slate-800/50">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onLike(post.id); }}
                      className="flex items-center gap-2 text-slate-400 dark:text-slate-500 hover:text-pink-600 dark:hover:text-pink-500 transition-colors group/btn"
                    >
                      <svg className="w-5 h-5 group-active/btn:scale-125 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" /></svg>
                      <span className="text-xs font-black tracking-widest">{stats.likes}</span>
                    </button>
                    <button 
                      onClick={() => onNavigate('article', post)}
                      className="flex items-center gap-2 text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863/0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                      <span className="text-xs font-black tracking-widest">{stats.comments.length}</span>
                    </button>
                    <button 
                      onClick={() => onNavigate('article', post)}
                      className="ml-auto text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-500 hover:text-indigo-700 dark:hover:text-indigo-400 flex items-center gap-1 group/more"
                    >
                      Explore Full Detail
                      <svg className="w-4 h-4 transition-transform group-hover/more:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        }) : (
          <div className="text-center py-24 space-y-4">
            <div className="text-6xl opacity-20">📂</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">No articles found</h3>
            <p className="text-slate-500">We couldn't find any articles matching "{searchQuery}" or your current filters.</p>
            <button 
              onClick={clearFilters}
              className="text-indigo-600 dark:text-indigo-500 font-bold uppercase text-xs tracking-widest hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-8">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          
          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, idx) => {
              const page = idx + 1;
              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-12 h-12 rounded-2xl font-black text-sm uppercase transition-all shadow-sm ${
                    currentPage === page 
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30' 
                    : 'bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-800 hover:border-indigo-600 dark:hover:border-slate-700 hover:text-indigo-600 dark:hover:text-slate-300'
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default Blog;
