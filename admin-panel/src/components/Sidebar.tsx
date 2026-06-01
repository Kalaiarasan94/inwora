import React from 'react';
import { Users, Upload, LayoutDashboard, CreditCard } from 'lucide-react';

// This is a special checklist telling React what inputs this Sidebar needs to work
interface SidebarProps {
  activeTab: 'users' | 'updates' | 'plans';
  setActiveTab: (tab: 'users' | 'updates' | 'plans') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800 shrink-0">
      {/* Top Header Logo Zone */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Inwora Logo" className="h-8 w-8 object-contain" />
          <h2 className="text-xl font-bold tracking-wide text-amber-500">Inwora Admin</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">Platform Control Deck</p>
      </div>

      {/* Navigation Buttons List */}
      <nav className="flex-1 p-4 space-y-2">
        {/* Button 1: User Profiles */}
        <button
          onClick={() => setActiveTab('users')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-150 ${
            activeTab === 'users'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10'
              : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
          }`}
        >
          <Users className="h-5 w-5" />
          <span>User Profiles</span>
        </button>

        {/* Button 2: Daily Poster Content */}
        <button
          onClick={() => setActiveTab('updates')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-150 ${
            activeTab === 'updates'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10'
              : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
          }`}
        >
          <Upload className="h-5 w-5" />
          <span>Daily Poster Content</span>
        </button>

        {/* Button 3: Platform Plans */}
        <button
          onClick={() => setActiveTab('plans')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-150 ${
            activeTab === 'plans'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10'
              : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
          }`}
        >
          <CreditCard className="h-5 w-5" />
          <span>Platform Plans</span>
        </button>
      </nav>

      {/* Bottom Small Text */}
      <div className="p-4 border-t border-slate-800 text-center">
        <p className="text-xs text-slate-500">v1.1.0 • Inwora Platform</p>
      </div>
    </aside>
  );
};