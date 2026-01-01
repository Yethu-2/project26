
import React from 'react';

const About: React.FC = () => {
  const techStack = [
    { name: 'TypeScript', level: 90, icon: 'TS' },
    { name: 'React/Next.js', level: 85, icon: 'RE' },
    { name: 'Node.js', level: 80, icon: 'NO' },
    { name: 'PostgreSQL', level: 75, icon: 'DB' },
    { name: 'Kubernetes', level: 60, icon: 'K8' },
    { name: 'Rust', level: 45, icon: 'RS' },
  ];

  const roadmap = [
    { status: 'Completed', title: 'Data Structures & Algorithms', desc: 'Mastered core paradigms and complexity analysis.' },
    { status: 'Current', title: 'Distributed Systems', desc: 'Focusing on CAP theorem, consensus algorithms (Raft), and eventual consistency.' },
    { status: 'Upcoming', title: 'Compilers & PL Theory', desc: 'Exploring how code transforms from high-level syntax to machine instructions.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-24 transition-colors">
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-600/10 rounded-full border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest">
            Identity & Vision
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight">
            I'm Alex, an IT Student <br/> & <span className="text-indigo-600 dark:text-indigo-500">Systems Builder.</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-xl">
            Currently pursuing my degree in Computer Science, I spend my time at the intersection of academic theory and production engineering. I believe the best way to understand the stack is to document the journey.
          </p>
          <div className="flex gap-6">
            <div className="space-y-1">
              <div className="text-2xl font-black text-slate-900 dark:text-white">Senior</div>
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">University Year</div>
            </div>
            <div className="w-px h-10 bg-slate-200 dark:bg-slate-800" />
            <div className="space-y-1">
              <div className="text-2xl font-black text-slate-900 dark:text-white">GPA 3.9</div>
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Academic Excellence</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square bg-slate-100 dark:bg-slate-900 rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden relative group">
             <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt="Profile" />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
             <div className="absolute bottom-8 left-8 text-white space-y-1">
                <div className="text-sm font-black uppercase tracking-widest">Based in New York</div>
                <div className="text-[10px] opacity-60">Open for Collaborations</div>
             </div>
          </div>
        </div>
      </section>

      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Technical Arsenal</h2>
          <p className="text-slate-500 max-w-lg mx-auto">A snapshot of my core competencies as I evolve through my IT studies.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {techStack.map(tech => (
            <div key={tech.name} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm hover:border-indigo-600 transition-all group">
              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center justify-center font-black text-indigo-600 dark:text-indigo-400 mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                {tech.icon}
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">{tech.name}</h3>
              <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${tech.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 dark:bg-indigo-950/20 text-white rounded-[40px] p-8 md:p-16 border border-slate-800 dark:border-indigo-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full -mr-48 -mt-48" />
        <div className="relative space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-black">2024-2025 Roadmap</h2>
            <p className="text-slate-400 max-w-xl">I'm currently doubling down on low-level infrastructure and high-availability design.</p>
          </div>
          <div className="space-y-8 border-l-2 border-indigo-600/30 pl-8">
            {roadmap.map((item, idx) => (
              <div key={idx} className="relative">
                <div className={`absolute -left-[41px] top-0 w-4 h-4 rounded-full border-2 border-slate-900 ${item.status === 'Current' ? 'bg-indigo-500 animate-pulse' : item.status === 'Completed' ? 'bg-green-500' : 'bg-slate-700'}`} />
                <div className="space-y-2">
                  <div className={`text-[10px] font-black uppercase tracking-widest ${item.status === 'Current' ? 'text-indigo-400' : item.status === 'Completed' ? 'text-green-500' : 'text-slate-500'}`}>
                    {item.status}
                  </div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-slate-400 text-sm max-w-lg leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
