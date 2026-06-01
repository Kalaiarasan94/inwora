import React, { useState, useEffect } from 'react';
import { FileImage, ImageUp } from 'lucide-react';

interface User {
  id: number;
  company_name: string;
}

export const TemplateUploadForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('daily_rate');
  const [selectedUser, setSelectedUser] = useState<string>('');
  const [users, setUsers] = useState<User[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetch('http://10.118.181.213:5000/api/admin/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Error fetching users for poster assignment:", err));
  }, []);

  const handleTemplateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Please select a file first!");
    if (!selectedUser) return alert("Please select a user to assign this poster to!");

    setUploading(true);
    const formData = new FormData();
    formData.append('posterImage', file);

    try {
      const res = await fetch(`http://10.118.181.213:5000/api/admin/users/${selectedUser}/poster`, {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        alert("🚀 User-specific poster uploaded and assigned successfully!");
        setTitle('');
        setFile(null);
        setSelectedUser('');
      }
    } catch (err) {
      alert("Error uploading user-specific poster asset.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
        <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
          <FileImage className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">User Profile Poster Upload</h3>
          <p className="text-xs text-slate-400">Assign a specific branded poster to a user's mobile dashboard.</p>
        </div>
      </div>

      <form onSubmit={handleTemplateSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase">Select Targeted Showroom User</label>
          <select
            value={selectedUser} onChange={e => setSelectedUser(e.target.value)}
            className="mt-1.5 w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 rounded-xl px-4 py-3 text-sm font-semibold transition outline-none"
            required
          >
            <option value="">-- Choose Showroom --</option>
            {users.map(user => (
              <option key={user.id} value={user.id.toString()}>{user.company_name} (ID: {user.id})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Poster Graphic File</label>
          <div className="relative border-2 border-dashed border-slate-200 hover:border-indigo-400 bg-slate-50 rounded-xl p-4 text-center cursor-pointer">
            <input
              type="file" accept="image/*" onChange={e => setFile(e.target.files ? e.target.files[0] : null)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" required
            />
            <div className="space-y-1">
              <ImageUp className="h-8 w-8 text-slate-400 mx-auto" />
              <div className="text-xs font-bold text-slate-600">
                {file ? <span className="text-indigo-600">{file.name}</span> : "Click to select poster image file"}
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit" disabled={uploading}
          className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md transition"
        >
          <ImageUp className="h-4 w-4" />
          {uploading ? 'Uploading graphic...' : 'Commit Layout to Server'}
        </button>
      </form>
    </div>
  );
};