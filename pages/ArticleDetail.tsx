
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Post, Comment, InteractionState, ChatMessage, ViewType, User } from '../types';
import { gemini } from '../services/geminiService';
import { MOCK_POSTS } from '../constants';

interface ArticleDetailProps {
  post: Post;
  interactions: InteractionState;
  onLike: () => void;
  onComment: (text: string, parentId?: string) => void;
  onLikeComment: (commentId: string) => void;
  onNavigate: (view: ViewType, post: Post) => void;
  user: User | null;
  onToggleFavorite: () => void;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ post, interactions, onLike, onComment, onLikeComment, onNavigate, user, onToggleFavorite }) => {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [discussionPoints, setDiscussionPoints] = useState<string[]>([]);
  const [copyFeedback, setCopyFeedback] = useState(false);
  
  const [chatMode, setChatMode] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [isAsking, setIsAsking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const isFavorited = user?.favorites.posts.includes(post.id) || false;

  const relatedPosts = useMemo(() => {
    return MOCK_POSTS
      .filter(p => p.id !== post.id)
      .sort((a, b) => {
        if (a.category === post.category && b.category !== post.category) return -1;
        if (a.category !== post.category && b.category === post.category) return 1;
        return 0;
      })
      .slice(0, 3);
  }, [post.id, post.category]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [post.id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSummarize = async () => {
    setIsSummarizing(true);
    const summary = await gemini.summarizeArticle(post.title, post.content);
    setAiSummary(summary);
    const points = await gemini.generateDiscussionPoints(post.title);
    setDiscussionPoints(points);
    setIsSummarizing(false);
  };

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion.trim() || isAsking) return;

    const userMsg = currentQuestion.trim();
    setCurrentQuestion("");
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsAsking(true);

    const answer = await gemini.askAboutArticle(post.title, post.content, userMsg, chatHistory);
    setChatHistory(prev => [...prev, { role: 'model', text: answer }]);
    setIsAsking(false);
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onComment(newComment, replyTo || undefined);
      setNewComment("");
      setReplyTo(null);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 transition-colors">
      <header className="space-y-6 md:space-y-8 text-center max-w-3xl mx-auto">
        <div className="flex justify-center gap-3">
           <span className="px-3 md:px-4 py-1 md:py-1.5 bg-indigo-600 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-wider text-white shadow-lg shadow-indigo-600/20">{post.category}</span>
           <span className="px-3 md:px-4 py-1 md:py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 transition-colors">{post.readTime}</span>
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-slate-900 dark:text-white px-2 transition-colors">{post.title}</h1>
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-slate-400 dark:text-slate-500 transition-colors">
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden ring-2 ring-indigo-500/10 dark:ring-indigo-500/20 transition-colors">
                <img src={`https://i.pravatar.cc/150?u=${post.author}`} alt="" />
              </div>
              <span className="font-bold text-slate-700 dark:text-slate-200 text-sm md:text-base transition-colors">{post.author}</span>
           </div>
           <span className="hidden sm:block w-1.5 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full" />
           <span className="text-[10px] md:text-sm font-bold uppercase tracking-widest">{post.date}</span>
        </div>
      </header>

      <div className="rounded-[24px] md:rounded-[40px] overflow-hidden aspect-[16/9] md:aspect-[21/9] border border-slate-200 dark:border-slate-800 shadow-2xl relative group transition-colors">
        <img src={post.coverImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-40 dark:opacity-60 transition-opacity" />
      </div>

      <div className="grid lg:grid-cols-12 gap-12 md:gap-16 relative">
        {/* Sidebar Tools */}
        <aside className="lg:col-span-3 lg:order-2 space-y-6 md:space-y-8">
          <div className="lg:sticky lg:top-24 space-y-6 md:space-y-8">
             <div className="bg-white dark:bg-slate-900 rounded-[24px] md:rounded-3xl p-5 md:p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-xl transition-colors">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    <span className="text-[10px] font-black uppercase tracking-widest">AI Agent</span>
                  </div>
                  {aiSummary && (
                    <button 
                      onClick={() => setChatMode(!chatMode)}
                      className="text-[9px] font-black text-indigo-600 dark:text-indigo-500 hover:text-slate-900 dark:hover:text-white transition-colors uppercase"
                    >
                      {chatMode ? "Summary" : "Ask AI"}
                    </button>
                  )}
               </div>

               {chatMode ? (
                 <div className="space-y-4 h-[300px] md:h-[400px] flex flex-col">
                    <div className="flex-grow overflow-y-auto space-y-4 pr-1 custom-scrollbar text-[11px]">
                       <div className="bg-indigo-50 dark:bg-indigo-600/10 p-3 rounded-xl text-slate-700 dark:text-slate-300 italic transition-colors">
                         Ask anything about this article.
                       </div>
                       {chatHistory.map((msg, i) => (
                         <div key={i} className={`p-3 rounded-xl transition-colors ${msg.role === 'user' ? 'bg-slate-100 dark:bg-slate-800 ml-4 text-slate-800 dark:text-slate-200' : 'bg-indigo-600/5 dark:bg-indigo-600/20 mr-4 text-slate-800 dark:text-slate-200'}`}>
                            <span className="font-bold block mb-1 uppercase text-[8px] opacity-50">{msg.role === 'user' ? 'You' : 'Gemini'}</span>
                            {msg.text}
                         </div>
                       ))}
                       {isAsking && <div className="text-[8px] text-slate-500 animate-pulse font-black uppercase tracking-widest">Thinking...</div>}
                       <div ref={chatEndRef} />
                    </div>
                    <form onSubmit={handleAskAI} className="relative pt-2 border-t border-slate-100 dark:border-slate-800">
                      <input 
                        type="text" 
                        value={currentQuestion}
                        onChange={(e) => setCurrentQuestion(e.target.value)}
                        placeholder="Type a question..."
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-[11px] focus:outline-none focus:ring-1 focus:ring-indigo-600 text-slate-900 dark:text-white transition-colors shadow-inner"
                      />
                    </form>
                 </div>
               ) : (
                 <div className="space-y-4">
                    {aiSummary ? (
                      <div className="animate-fade-in space-y-4">
                        <p className="text-[11px] md:text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line transition-colors">{aiSummary}</p>
                        <button 
                         onClick={() => { setChatMode(true); if(chatHistory.length === 0) setChatHistory([{role: 'model', text: 'How can I help you explore this post?'}]) }}
                         className="w-full bg-indigo-50 dark:bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all border border-indigo-100 dark:border-transparent"
                        >
                          Chat with AI Agent
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">Get an instant AI-powered 30-second breakdown.</p>
                        <button 
                         onClick={handleSummarize}
                         disabled={isSummarizing}
                         className="w-full bg-indigo-50 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-500/30 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all disabled:opacity-50"
                        >
                          {isSummarizing ? "Thinking..." : "Summarize Article"}
                        </button>
                      </div>
                    )}
                 </div>
               )}
             </div>

             <div className="flex lg:flex-col gap-4">
                <button 
                  onClick={onLike}
                  className="flex-grow flex items-center justify-center gap-3 py-4 md:py-5 bg-white dark:bg-slate-900 rounded-[20px] md:rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-pink-500/50 hover:bg-pink-50 dark:hover:bg-pink-500/5 transition-all group shadow-sm dark:shadow-none"
                >
                  <svg className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-pink-600 dark:group-hover:text-pink-500 transition-colors" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" /></svg>
                  <span className="font-black text-slate-700 dark:text-slate-300 text-[10px] md:text-xs uppercase tracking-widest">{interactions.likes}</span>
                </button>
                
                <button 
                  onClick={onToggleFavorite}
                  className={`flex-grow flex items-center justify-center gap-3 py-4 md:py-5 rounded-[20px] md:rounded-3xl border transition-all group shadow-sm dark:shadow-none ${isFavorited ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-600/20 text-white' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/5'}`}
                >
                  <svg className={`w-5 h-5 ${isFavorited ? 'text-white' : 'text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'}`} fill={isFavorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                  <span className={`font-black text-[10px] md:text-xs uppercase tracking-widest transition-colors ${isFavorited ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>{isFavorited ? 'Saved' : 'Save'}</span>
                </button>

                <button 
                  onClick={copyLink}
                  className={`flex-grow sm:flex-initial flex items-center justify-center gap-3 py-4 md:py-5 bg-white dark:bg-slate-900 rounded-[20px] md:rounded-3xl border border-slate-200 dark:border-slate-800 transition-all shadow-sm dark:shadow-none ${copyFeedback ? 'text-green-600 dark:text-green-500 border-green-500/50' : 'text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                >
                  {copyFeedback ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg> : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>}
                  <span className="font-black text-[10px] md:text-xs uppercase tracking-widest">Share</span>
                </button>
             </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 lg:order-1 space-y-12 md:space-y-16">
          <div className="prose prose-slate dark:prose-invert prose-sm md:prose-lg max-w-none text-slate-700 dark:text-slate-300 leading-relaxed space-y-6 md:space-y-8 font-medium transition-colors">
            <p className="text-xl md:text-2xl text-slate-900 dark:text-white font-bold tracking-tight border-l-4 border-indigo-600 pl-4 md:pl-8 py-2 bg-indigo-50 dark:bg-indigo-600/5 rounded-r-2xl transition-colors">{post.excerpt}</p>
            {post.content.split('\n').map((para, i) => {
              const text = para.trim();
              if (!text) return <br key={i} />;
              if (text.startsWith('##')) return <h2 key={i} className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-10 md:mt-12 mb-4 md:mb-6 transition-colors">{text.replace('##', '').trim()}</h2>;
              if (text.startsWith('###')) return <h3 key={i} className="text-lg md:text-xl font-bold text-indigo-600 dark:text-indigo-400 mt-6 md:mt-8 mb-2 md:mb-4 transition-colors">{text.replace('###', '').trim()}</h3>;
              return <p key={i} className="mb-4 md:mb-6 text-sm md:text-base lg:text-lg">{text}</p>;
            })}
          </div>

          {discussionPoints.length > 0 && (
            <div className="p-6 md:p-8 bg-indigo-50 dark:bg-indigo-950/20 rounded-[24px] md:rounded-[32px] border border-indigo-100 dark:border-indigo-500/20 relative overflow-hidden group shadow-sm transition-colors">
              <h3 className="text-xl md:text-2xl font-black mb-6 text-slate-900 dark:text-white flex items-center gap-3 transition-colors">
                <span className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                </span>
                Let's Discuss
              </h3>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {discussionPoints.map((point, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-900/60 p-5 rounded-xl border border-slate-200 dark:border-slate-800 text-[11px] md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-semibold hover:border-indigo-600 dark:hover:border-indigo-500/30 transition-all shadow-sm">
                    "{point}"
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Community Conversation */}
          <section className="mt-16 md:mt-24 space-y-8 md:space-y-12">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-4 transition-colors">
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white transition-colors">Conversation</h3>
              <div className="text-[10px] md:text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{interactions.comments.length} Perspectives</div>
            </div>
            
            <form onSubmit={handleSubmitComment} className="space-y-4 md:space-y-6">
              {replyTo && (
                <div className="flex items-center justify-between bg-indigo-50 dark:bg-indigo-600/10 px-4 py-2 rounded-lg border border-indigo-100 dark:border-indigo-500/20">
                   <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Replying to Comment</span>
                   <button type="button" onClick={() => setReplyTo(null)} className="text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 transition-colors">✕</button>
                </div>
              )}
              <div className="relative">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={replyTo ? "Write your reply..." : "Share your engineering perspective..."}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[20px] md:rounded-[32px] p-6 md:p-8 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all text-slate-900 dark:text-slate-100 min-h-[120px] md:min-h-[160px] text-base md:text-lg font-medium shadow-xl dark:shadow-none"
                />
              </div>
              <div className="flex justify-end">
                <button 
                  type="submit"
                  className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-8 md:px-10 py-3.5 md:py-4 rounded-xl md:rounded-2xl font-black uppercase text-xs md:text-sm tracking-widest transition-all shadow-lg active:scale-95"
                >
                  Post Perspective
                </button>
              </div>
            </form>

            <div className="space-y-8 md:space-y-12">
              {interactions.comments.map(comment => (
                <div key={comment.id} className="space-y-6">
                  <div className="flex gap-4 md:gap-6 group">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-slate-100 dark:bg-gradient-to-br dark:from-indigo-600/20 dark:to-slate-800 shrink-0 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400 text-sm md:text-base uppercase transition-colors">
                      {comment.author.charAt(0)}
                    </div>
                    <div className="space-y-2 md:space-y-3 flex-grow">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <span className="font-black text-slate-900 dark:text-white text-base md:text-lg transition-colors">{comment.author}</span>
                        <span className="text-[9px] md:text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest transition-colors">{comment.date}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-lg transition-colors">{comment.content}</p>
                      <div className="flex items-center gap-6 text-[10px] md:text-xs font-black text-slate-400 dark:text-slate-500 pt-1 uppercase transition-colors">
                        <button 
                          onClick={() => onLikeComment(comment.id)}
                          className="flex items-center gap-1.5 hover:text-pink-600 dark:hover:text-pink-500 transition-all active:scale-110"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" /></svg>
                          Helpful ({comment.likes})
                        </button>
                        <button onClick={() => { setReplyTo(comment.id); window.scrollTo({top: document.querySelector('form')?.offsetTop ? document.querySelector('form')!.offsetTop - 200 : 0, behavior: 'smooth'})}} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Reply</button>
                      </div>
                    </div>
                  </div>
                  {/* Replies */}
                  {comment.replies.length > 0 && (
                    <div className="ml-8 sm:ml-20 space-y-6 md:space-y-8 border-l-2 border-slate-100 dark:border-slate-800 pl-4 sm:pl-10 transition-colors">
                       {comment.replies.map(reply => (
                         <div key={reply.id} className="flex gap-3 md:gap-4">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0 flex items-center justify-center font-bold text-slate-400 dark:text-slate-500 text-[10px] md:text-xs uppercase transition-colors">
                              {reply.author.charAt(0)}
                            </div>
                            <div className="space-y-1 md:space-y-2 flex-grow">
                               <div className="flex items-center gap-3">
                                  <span className="font-bold text-slate-800 dark:text-white text-sm transition-colors">{reply.author}</span>
                                  <span className="text-[8px] md:text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase transition-colors">{reply.date}</span>
                               </div>
                               <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm leading-relaxed transition-colors">{reply.content}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Author Biography Section */}
          <section className="bg-slate-100 dark:bg-slate-900/40 rounded-[32px] md:rounded-[40px] p-8 md:p-12 border border-slate-200 dark:border-slate-800 shadow-xl dark:shadow-none relative overflow-hidden group transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 blur-[60px] rounded-full -mr-16 -mt-16 pointer-events-none" />
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10 relative z-10">
              <div className="shrink-0">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-[24px] md:rounded-[32px] overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-2xl relative group-hover:border-indigo-600 dark:group-hover:border-indigo-500/50 transition-colors duration-500 bg-white">
                  <img src={`https://i.pravatar.cc/150?u=${post.author}`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-90 group-hover:opacity-100" alt={post.author} />
                </div>
              </div>
              <div className="space-y-4 text-center md:text-left">
                <div className="space-y-1">
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white leading-tight transition-colors">Meet {post.author}</h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-black uppercase text-[10px] md:text-xs tracking-widest transition-colors">Senior Technical Lead & Content Strategist</p>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl font-medium transition-colors">
                  Alex is a full-stack engineer and open-source enthusiast with over a decade of experience in building scalable cloud architectures. 
                  Currently focusing on Distributed Systems and AI agents, Alex believes in democratizing complex engineering patterns through clear, 
                  actionable documentation and shared experiences.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                   {['Twitter', 'GitHub', 'LinkedIn'].map(social => (
                     <button key={social} className="text-[10px] md:text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest hover:text-slate-900 dark:hover:text-white transition-colors border-b border-transparent hover:border-indigo-600 pb-1">
                       {social}
                     </button>
                   ))}
                </div>
              </div>
            </div>
          </section>

          {/* Related Insights */}
          <section className="mt-16 md:mt-32 pt-16 md:pt-24 border-t border-slate-100 dark:border-slate-900 space-y-8 md:space-y-12 transition-colors">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white transition-colors">Keep Exploring</h3>
              <span className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-500 transition-colors">Related to {post.category}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {relatedPosts.map(related => (
                <div 
                  key={related.id}
                  onClick={() => onNavigate('article', related)}
                  className="group cursor-pointer flex flex-col bg-white dark:bg-slate-900/30 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-800/50 hover:border-indigo-600 dark:hover:border-indigo-500/30 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl dark:shadow-none"
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={related.coverImage} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      alt="" 
                    />
                  </div>
                  <div className="p-5 md:p-6 space-y-3 flex-grow">
                    <div className="flex justify-between items-center">
                       <span className="text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{related.category}</span>
                       <span className="text-[9px] text-slate-400 dark:text-slate-600 font-bold uppercase">{related.readTime}</span>
                    </div>
                    <h4 className="text-lg md:text-xl font-black text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2 leading-tight">
                      {related.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
