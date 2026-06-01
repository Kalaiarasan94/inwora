import React, { useState, useEffect } from 'react';
import { CreditCard, Save, RefreshCw } from 'lucide-react';

interface Plan {
  id: number;
  name: string;
  price: number;
  description: string;
  features: string; // JSON string
}

export const PlanManagement: React.FC = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<number | null>(null);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://10.118.181.213:5000/api/admin/plans');
      const data = await res.json();
      setPlans(data);
    } catch (err) {
      console.error("Could not load plans:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleUpdatePlan = async (plan: Plan) => {
    setSaving(plan.id);
    try {
      const res = await fetch(`http://10.118.181.213:5000/api/admin/plans/${plan.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: plan.name,
          price: plan.price,
          description: plan.description,
          features: JSON.parse(plan.features || '[]')
        })
      });
      if (res.ok) {
        alert("Plan updated successfully!");
      }
    } catch (err) {
      alert("Failed to update plan.");
    } finally {
      setSaving(null);
    }
  };

  const updatePlanInState = (id: number, field: keyof Plan, value: any) => {
    setPlans(plans.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Platform Plans</h1>
          <p className="text-slate-500 text-sm mt-1">Configure subscription packages and pricing for showrooms.</p>
        </div>
        <button
          onClick={fetchPlans}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-sm font-semibold shadow-sm transition"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh Plans
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center p-12 bg-white rounded-2xl min-h-[300px]">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map(plan => (
            <div key={plan.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
                <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                  <CreditCard className="h-6 w-6" />
                </div>
                <input
                  type="text"
                  value={plan.name}
                  onChange={e => updatePlanInState(plan.id, 'name', e.target.value)}
                  className="text-lg font-bold text-slate-900 bg-transparent border-none focus:ring-0 w-full"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase">Monthly Price (₹)</label>
                  <input
                    type="number"
                    value={plan.price}
                    onChange={e => updatePlanInState(plan.id, 'price', parseFloat(e.target.value))}
                    className="mt-1.5 w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 rounded-xl px-4 py-3 text-sm font-semibold transition outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase">Plan Description</label>
                  <textarea
                    value={plan.description}
                    onChange={e => updatePlanInState(plan.id, 'description', e.target.value)}
                    rows={3}
                    className="mt-1.5 w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 rounded-xl px-4 py-3 text-sm font-semibold transition outline-none"
                  />
                </div>

                <button
                  onClick={() => handleUpdatePlan(plan)}
                  disabled={saving === plan.id}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl shadow-md transition"
                >
                  <Save className="h-4 w-4" />
                  {saving === plan.id ? 'Saving...' : 'Update Plan Settings'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
