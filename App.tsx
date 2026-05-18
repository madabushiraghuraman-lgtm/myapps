/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Background3D } from './components/Background3D';
import { Dashboard } from './components/Dashboard';
import { ProjectManager } from './components/ProjectManager';
import { SubAppLibrary } from './components/SubAppLibrary';
import { Project } from './types';
import { 
  LayoutDashboard, 
  Briefcase, 
  Boxes, 
  Settings,
  Bell,
  Search,
  User
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'projects' | 'library'>('projects');
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('nexus_projects');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('nexus_projects', JSON.stringify(projects));
  }, [projects]);

  const tabs = [
    { id: 'dashboard', label: 'Monitor', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'library', label: 'Ecosystem', icon: Boxes },
  ];

  return (
    <div className="min-h-screen text-white selection:bg-[#7000ff]/30">
      <Background3D />
      
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 h-20 border-b border-white/10 bg-[#050505]/40 backdrop-blur-xl z-50">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-default">
            <div className="w-10 h-10 bg-gradient-to-br from-[#7000ff] to-[#00f2ff] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(112,0,255,0.4)] group-hover:scale-110 transition-transform">
              <span className="font-black text-xl italic">N</span>
            </div>
            <div>
              <h1 className="font-black text-2xl tracking-tighter leading-none">NEXUS</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">Operation Center</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all relative ${
                  activeTab === tab.id ? 'text-white' : 'text-white/40 hover:text-white/70'
                }`}
              >
                <tab.icon size={18} />
                <span className="font-semibold text-sm">{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/10 rounded-xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-white/40 hover:text-white transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#ff007a] rounded-full shadow-[0_0_10px_rgba(255,0,122,0.5)]" />
            </button>
            <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center overflow-hidden cursor-pointer hover:border-[#7000ff] transition-colors">
              <User size={20} className="text-white/40" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === 'dashboard' && <Dashboard projects={projects} />}
            {activeTab === 'projects' && <ProjectManager projects={projects} setProjects={setProjects} />}
            {activeTab === 'library' && <SubAppLibrary />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile nav rail */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-[#050505]/80 backdrop-blur-2xl border-t border-white/10 px-6 flex items-center justify-around z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex flex-col items-center gap-1 ${
              activeTab === tab.id ? 'text-[#7000ff]' : 'text-white/40'
            }`}
          >
            <tab.icon size={24} />
            <span className="text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

