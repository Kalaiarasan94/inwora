import React, { useState, useEffect } from 'react';
import { RefreshCw, CheckCircle, XCircle, ShieldCheck, ShieldAlert, Eye, Trash2, Download, MessageSquare, RotateCcw } from 'lucide-react';

// This outlines what data fields a "User" has inside our PostgreSQL database
interface User {
  id: number;
  company_name: string;
  email: string;
  phone: string;
  address: string;
  tagline: string;
  logo_url: string;
  is_active: number;
  subscription_plan: string;
}

export const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewTrash, setViewTrash] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showPrompt, setShowPrompt] = useState<string | null>(null);
  const [rates, setRates] = useState<any>(null);

  // This function fetches the shop data from your backend server
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const endpoint = viewTrash ? '/api/admin/users/trash' : '/api/admin/users';
      const res = await fetch(`http://10.118.181.213:5000${endpoint}`);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Could not load users:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRates = async () => {
    try {
      const res = await fetch('http://10.118.181.213:5000/api/admin/latest-rates');
      const data = await res.json();
      setRates(data);
    } catch (err) {
      console.error("Could not load rates:", err);
    }
  };

  // Run this function automatically when this component mounts on screen
  useEffect(() => {
    fetchUsers();
    fetchRates();
  }, [viewTrash]);

  // This function turns a user account ON or OFF when you click the button
  const handleToggleStatus = async (id: number, currentStatus: number) => {
    const nextStatus = currentStatus === 1 ? 0 : 1;
    try {
      const res = await fetch(`http://10.118.181.213:5000/api/admin/users/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: nextStatus })
      });
      if (res.ok) {
        // Update the screen instantly without needing a page refresh
        setUsers(users.map(u => u.id === id ? { ...u, is_active: nextStatus } : u));
      } else {
        alert("Server failed to update user status.");
      }
    } catch (err) {
      alert("Network error: Could not connect to server to change status.");
    }
  };

  const handleDeleteUser = async (id: number) => {
    if (!window.confirm("Move this user to trash?")) return;
    try {
      const res = await fetch(`http://10.118.181.213:5000/api/admin/users/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setUsers(users.filter(u => u.id !== id));
      }
    } catch (err) {
      alert("Failed to delete user.");
    }
  };

  const handleRestoreUser = async (id: number) => {
    try {
      const res = await fetch(`http://10.118.181.213:5000/api/admin/users/${id}/restore`, {
        method: 'PATCH'
      });
      if (res.ok) {
        setUsers(users.filter(u => u.id !== id));
      }
    } catch (err) {
      alert("Failed to restore user.");
    }
  };

  const generatePrompt = (user: User) => {
    const prompt = `Create a professional jewelry marketing poster for "${user.company_name}".
Tagline: "${user.tagline || 'Purity is our priority'}"
Address: "${user.address}"
Phone: "${user.phone}"
Live Rates for today:
- 24K Gold: ₹${rates?.gold_24k || 'N/A'} per gram
- 22K Gold: ₹${rates?.gold_22k || 'N/A'} per gram
- 18K Gold: ₹${rates?.gold_18k || 'N/A'} per gram
- Silver: ₹${rates?.silver || 'N/A'} per 10 grams

Logo URL: ${user.logo_url || 'No logo uploaded'}

Design style: Luxury, elegant, gold-themed, suitable for Instagram/WhatsApp status. Please include all the rates clearly.`;
    
    setShowPrompt(prompt);
  };

  const downloadLogo = (url: string, name: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `${name}-logo`;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            {viewTrash ? 'Trash Registry' : 'Registered Jewellery Shops'}
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {viewTrash ? 'Manage deleted showroom profiles.' : 'Manage core shop licenses and tracking logs.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewTrash(!viewTrash)}
            className={`inline-flex items-center gap-2 px-4 py-2 border rounded-xl text-sm font-semibold shadow-sm transition ${
              viewTrash 
              ? 'bg-amber-50 border-amber-200 text-amber-700' 
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {viewTrash ? <RotateCcw className="h-4 w-4" /> : <Trash2 className="h-4 w-4" />}
            {viewTrash ? 'View Active Users' : 'View Trash'}
          </button>
          <button
            onClick={fetchUsers}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-sm font-semibold shadow-sm transition"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh Registry
          </button>
        </div>
      </div>

      {/* Table List View */}
      {loading ? (
        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl min-h-[300px]">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-500 p-4">
                  <th className="p-4 pl-6">Business Details</th>
                  <th className="p-4">Contacts</th>
                  {!viewTrash && <th className="p-4">Subscription</th>}
                  {!viewTrash && <th className="p-4">Status</th>}
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={viewTrash ? 3 : 5} className="p-12 text-center text-slate-400 font-medium">
                      No showrooms found in this registry.
                    </td>
                  </tr>
                ) : (
                  users.map(user => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 pl-6">
                        <div className="flex items-center gap-3">
                          {user.logo_url ? (
                            <img src={user.logo_url} alt={user.company_name} className="h-10 w-10 rounded-full object-cover border border-slate-200" />
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400 border border-slate-200 uppercase">
                              No Logo
                            </div>
                          )}
                          <div>
                            <div className="font-semibold text-slate-900 text-base">{user.company_name}</div>
                            <div className="text-xs text-slate-400 mt-0.5 line-clamp-1 max-w-[200px]">{user.address}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">{user.email}</div>
                        <div className="text-xs text-slate-400">{user.phone}</div>
                      </td>
                      {!viewTrash && (
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase bg-amber-50 text-amber-700">
                            {user.subscription_plan}
                          </span>
                        </td>
                      )}
                      {!viewTrash && (
                        <td className="p-4">
                          <button
                            onClick={() => handleToggleStatus(user.id, user.is_active)}
                            className="group relative transition-transform active:scale-95"
                            title="Click to toggle status"
                          >
                            {user.is_active === 1 ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
                                <CheckCircle className="h-3.5 w-3.5" /> 
                                Live Account
                                <RefreshCw className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-50" />
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 rounded-full text-xs font-bold border border-rose-100 group-hover:bg-rose-100 transition-colors">
                                <XCircle className="h-3.5 w-3.5" /> 
                                Access Revoked
                                <RefreshCw className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-50" />
                              </span>
                            )}
                          </button>
                        </td>
                      )}
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {viewTrash ? (
                            <button
                              onClick={() => handleRestoreUser(user.id)}
                              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                              title="Restore User"
                            >
                              <RotateCcw className="h-4 w-4" />
                            </button>
                          ) : (
                            <>
                              <button
                                onClick={() => setSelectedUser(user)}
                                className="flex items-center gap-1 px-2 py-1 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors font-medium text-xs"
                                title="View Details"
                              >
                                <Eye className="h-4 w-4" />
                                <span>Details</span>
                              </button>
                              <button
                                onClick={() => generatePrompt(user)}
                                className="flex items-center gap-1 px-2 py-1 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors font-medium text-xs"
                                title="Generate AI Prompt"
                              >
                                <MessageSquare className="h-4 w-4" />
                                <span>Prompt</span>
                              </button>
                              {user.logo_url && (
                                <button
                                  onClick={() => downloadLogo(user.logo_url, user.company_name)}
                                  className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                                  title="Download Logo"
                                >
                                  <Download className="h-4 w-4" />
                                </button>
                              )}
                              <button
                                onClick={() => handleToggleStatus(user.id, user.is_active)}
                                className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors font-medium text-xs ${
                                  user.is_active === 1 ? 'text-rose-600 hover:bg-rose-50' : 'text-emerald-600 hover:bg-emerald-50'
                                }`}
                                title={user.is_active === 1 ? 'Block Shop' : 'Activate Shop'}
                              >
                                {user.is_active === 1 ? <ShieldAlert className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                                <span>{user.is_active === 1 ? 'Block' : 'Active'}</span>
                              </button>
                              <button
                                onClick={() => handleDeleteUser(user.id)}
                                className="flex items-center gap-1 px-2 py-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors font-medium text-xs"
                                title="Move to Trash"
                              >
                                <Trash2 className="h-4 w-4" />
                                <span>Delete</span>
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-xl font-bold text-slate-900">Showroom Identity Details</h3>
              <button onClick={() => setSelectedUser(null)} className="text-slate-400 hover:text-slate-600 p-1">
                <XCircle className="h-6 w-6" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex items-center gap-4">
                {selectedUser.logo_url ? (
                  <img src={selectedUser.logo_url} className="h-20 w-20 rounded-2xl object-cover border-2 border-amber-500/20 shadow-sm" />
                ) : (
                  <div className="h-20 w-20 rounded-2xl bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400 border border-slate-200">NO LOGO</div>
                )}
                <div>
                  <h4 className="text-2xl font-black text-slate-900 leading-tight">{selectedUser.company_name}</h4>
                  <p className="text-amber-600 font-bold text-xs uppercase tracking-widest mt-1">{selectedUser.subscription_plan} MEMBER</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Brand Tagline</label>
                  <p className="text-slate-700 font-semibold italic">"{selectedUser.tagline || 'No tagline set'}"</p>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Communication Email</label>
                  <p className="text-slate-700 font-semibold">{selectedUser.email}</p>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Business Helpline</label>
                  <p className="text-slate-700 font-semibold">{selectedUser.phone}</p>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Outlet Address</label>
                  <p className="text-slate-700 font-semibold leading-relaxed">{selectedUser.address}</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-50 flex justify-end">
              <button onClick={() => setSelectedUser(null)} className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all active:scale-95">
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Prompt Modal */}
      {showPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-indigo-50/50">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-indigo-600" />
                <h3 className="text-xl font-bold text-slate-900">AI Poster Prompt Ready</h3>
              </div>
              <button onClick={() => setShowPrompt(null)} className="text-slate-400 hover:text-slate-600 p-1">
                <XCircle className="h-6 w-6" />
              </button>
            </div>
            <div className="p-8">
              <p className="text-xs text-slate-500 mb-4 font-medium uppercase tracking-wider">Copy and paste this into ChatGPT or Gemini to generate a branded poster.</p>
              <div className="bg-slate-900 rounded-xl p-6 relative group">
                <pre className="text-slate-300 text-sm whitespace-pre-wrap font-mono leading-relaxed">{showPrompt}</pre>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(showPrompt);
                    alert("Prompt copied to clipboard!");
                  }}
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg backdrop-blur-sm transition-all"
                >
                  Copy Prompt
                </button>
              </div>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-50 flex justify-end">
              <button onClick={() => setShowPrompt(null)} className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all active:scale-95">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
