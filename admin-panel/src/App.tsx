import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { UserManagement } from './components/UserManagement';
import { DailyRatesForm } from './components/DailyRatesForm';
import { TemplateUploadForm } from './components/TemplateUploadForm';
import { PlanManagement } from './components/PlanManagement';

export default function App() {
  // This state variable remembers which section tab is currently selected
  const [activeTab, setActiveTab] = useState<'users' | 'updates' | 'plans'>('users');

  return (
    <div className="flex h-screen w-screen bg-slate-50 overflow-hidden">
      {/* 1. Sidebar Component on the Left */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. Main Content Board area on the Right */}
      <main className="flex-1 overflow-y-auto px-6 py-8 sm:p-12">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'users' ? (
            // If active tab is users, render User management table
            <UserManagement />
          ) : activeTab === 'plans' ? (
            <PlanManagement />
          ) : (
            // Otherwise, render Content Creation Dashboard Forms
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900">Publish Live Materials</h1>
                <p className="text-slate-500 text-sm mt-1">Deploy today's active parameters and creative poster components instantly.</p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <DailyRatesForm />
                <TemplateUploadForm />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}