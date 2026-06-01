import React, { useState, useEffect } from 'react';
import { Coins, CheckCircle2, Send } from 'lucide-react';

export const DailyRatesForm: React.FC = () => {
  const [gold24k, setGold24k] = useState('');
  const [gold22k, setGold22k] = useState('');
  const [gold18k, setGold18k] = useState('');
  const [silver, setSilver] = useState('');
  const [submitting, setSubmitting] = useState<string | null>(null);

  // Fetch today's rates if they exist
  useEffect(() => {
    fetch('http://10.118.181.213:5000/api/admin/latest-rates')
      .then(res => res.json())
      .then(data => {
        if (data && data.rate_date) {
          const today = new Date().toISOString().split('T')[0];
          // Only auto-fill if the latest rate is from today
          if (data.rate_date.startsWith(today)) {
            if (data.gold_24k) setGold24k(data.gold_24k.toString());
            if (data.gold_22k) setGold22k(data.gold_22k.toString());
            if (data.gold_18k) setGold18k(data.gold_18k.toString());
            if (data.silver) setSilver(data.silver.toString());
          }
        }
      })
      .catch(err => console.error("Error fetching rates:", err));
  }, []);

  const saveRate = async (type: string, value: string) => {
    if (!value) return alert(`Please enter a value for ${type}`);
    setSubmitting(type);
    const todayStr = new Date().toISOString().split('T')[0];

    try {
      const payload: any = { rate_date: todayStr };
      if (type === '24K') payload.gold_24k = parseFloat(value);
      if (type === '22K') payload.gold_22k = parseFloat(value);
      if (type === '18K') payload.gold_18k = parseFloat(value);
      if (type === 'Silver') payload.silver = parseFloat(value);

      const res = await fetch('http://10.118.181.213:5000/api/admin/rates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        alert(`🎉 ${type} rate published live!`);
      }
    } catch (err) {
      alert("Error uploading commodity market data values.");
    } finally {
      setSubmitting(null);
    }
  };

  const publishAll = async () => {
    setSubmitting('all');
    const todayStr = new Date().toISOString().split('T')[0];
    try {
      const payload = {
        rate_date: todayStr,
        gold_24k: gold24k ? parseFloat(gold24k) : null,
        gold_22k: gold22k ? parseFloat(gold22k) : null,
        gold_18k: gold18k ? parseFloat(gold18k) : null,
        silver: silver ? parseFloat(silver) : null,
      };

      const res = await fetch('http://10.118.181.213:5000/api/admin/rates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        alert("🚀 All metal rates have been published successfully!");
      }
    } catch (err) {
      alert("Failed to publish all rates.");
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-50 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
            <Coins className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Live Metal Pricing</h3>
            <p className="text-xs text-slate-400">Save rates individually or publish all at once.</p>
          </div>
        </div>
        <button
          onClick={publishAll}
          disabled={submitting === 'all'}
          className="flex items-center justify-center gap-2 px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all active:scale-95"
        >
          <Send className="h-4 w-4" />
          {submitting === 'all' ? 'Publishing...' : 'Publish All Rates'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* 24K Gold */}
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className="block text-xs font-bold text-slate-500 uppercase">Gold 24K (1g)</label>
            <input
              type="number" step="0.01" placeholder="e.g. 16200.00" value={gold24k}
              onChange={e => setGold24k(e.target.value)}
              className="mt-1.5 w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 rounded-xl px-4 py-3 text-sm font-semibold transition outline-none"
            />
          </div>
          <button
            onClick={() => saveRate('24K', gold24k)}
            disabled={submitting === '24K'}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition whitespace-nowrap min-w-[100px]"
          >
            {submitting === '24K' ? '...' : 'Save 24K'}
          </button>
        </div>

        {/* 22K Gold */}
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className="block text-xs font-bold text-slate-500 uppercase">Gold 22K (1g)</label>
            <input
              type="number" step="0.01" placeholder="e.g. 14800.00" value={gold22k}
              onChange={e => setGold22k(e.target.value)}
              className="mt-1.5 w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 rounded-xl px-4 py-3 text-sm font-semibold transition outline-none"
            />
          </div>
          <button
            onClick={() => saveRate('22K', gold22k)}
            disabled={submitting === '22K'}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition whitespace-nowrap min-w-[100px]"
          >
            {submitting === '22K' ? '...' : 'Save 22K'}
          </button>
        </div>

        {/* 18K Gold */}
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className="block text-xs font-bold text-slate-500 uppercase">Gold 18K (1g)</label>
            <input
              type="number" step="0.01" placeholder="e.g. 11900.00" value={gold18k}
              onChange={e => setGold18k(e.target.value)}
              className="mt-1.5 w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 rounded-xl px-4 py-3 text-sm font-semibold transition outline-none"
            />
          </div>
          <button
            onClick={() => saveRate('18K', gold18k)}
            disabled={submitting === '18K'}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition whitespace-nowrap min-w-[100px]"
          >
            {submitting === '18K' ? '...' : 'Save 18K'}
          </button>
        </div>

        {/* Silver */}
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className="block text-xs font-bold text-slate-500 uppercase">Silver (10g)</label>
            <input
              type="number" step="0.01" placeholder="e.g. 310.00" value={silver}
              onChange={e => setSilver(e.target.value)}
              className="mt-1.5 w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 rounded-xl px-4 py-3 text-sm font-semibold transition outline-none"
            />
          </div>
          <button
            onClick={() => saveRate('Silver', silver)}
            disabled={submitting === 'Silver'}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition whitespace-nowrap min-w-[100px]"
          >
            {submitting === 'Silver' ? '...' : 'Save Silver'}
          </button>
        </div>
      </div>
    </div>
  );
};