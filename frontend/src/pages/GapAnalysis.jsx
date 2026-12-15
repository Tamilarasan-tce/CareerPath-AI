import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import api from '../services/api';
import { Loading, ErrorBox, EmptyState } from '../components/UI';

export default function GapAnalysis() {
  const [careers, setCareers] = useState([]);
  const [careerId, setCareerId] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.post('/careers/recommendations')
      .then(response => {
        setCareers(response.data);
        const first = response.data[0];
        if (first) {
          setCareerId(first._id);
          setSelected(first);
        }
      })
      .catch(err => setError(err.response?.data?.message || 'Unable to load skill gaps'))
      .finally(() => setLoading(false));
  }, []);

  const chooseCareer = id => {
    setCareerId(id);
    setSelected(careers.find(career => career._id === id) || null);
  };

  if (loading) return <Loading text="Analyzing skill gaps..." />;

  return (
    <div>
      <div className="mb-6">
        <p className="text-sm font-semibold text-indigo-300">SKILL GAP ANALYSIS</p>
        <h1 className="mt-1 text-3xl font-bold">Compare your skills</h1>
        <p className="mt-2 text-slate-400">See what you already bring and what to build next.</p>
      </div>
      <ErrorBox message={error} />
      {careers.length ? (
        <>
          <label className="label">Select career</label>
          <select className="field mb-5 max-w-md" value={careerId} onChange={event => chooseCareer(event.target.value)}>
            {careers.map(career => <option value={career._id} key={career._id}>{career.title}</option>)}
          </select>
          <div className="card p-5">
            <h2 className="font-bold">{selected?.title} — required vs current</h2>
            <div className="mt-5 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={(selected?.skillGaps || []).map(gap => ({ name:gap.skill, current:gap.current, required:gap.required }))} layout="vertical">
                  <XAxis type="number" domain={[0,100]} tick={{fill:'#94a3b8'}} axisLine={{stroke:'#334155'}} tickLine={{stroke:'#334155'}} />
                  <YAxis type="category" dataKey="name" width={130} tick={{fill:'#cbd5e1'}} axisLine={{stroke:'#334155'}} tickLine={{stroke:'#334155'}} />
                  <Tooltip contentStyle={{background:'#111827',border:'1px solid #334155',borderRadius:12,color:'#e2e8f0'}} />
                  <Legend wrapperStyle={{color:'#cbd5e1'}} />
                  <Bar dataKey="current" fill="#818cf8" radius={[0,6,6,0]} name="Current" />
                  <Bar dataKey="required" fill="#c4b5fd" radius={[0,6,6,0]} name="Required" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card mt-5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-400"><tr>
                  <th className="px-5 py-4">Skill</th><th className="px-5 py-4">Current</th>
                  <th className="px-5 py-4">Required</th><th className="px-5 py-4">Gap</th><th className="px-5 py-4">Priority</th>
                </tr></thead>
                <tbody>{selected?.skillGaps.map(gap => (
                  <tr key={gap.skill} className="border-t border-slate-100">
                    <td className="px-5 py-4 font-semibold">{gap.skill}</td>
                    <td className="px-5 py-4">{gap.current}%</td><td className="px-5 py-4">{gap.required}%</td>
                    <td className="px-5 py-4">{gap.gap}%</td>
                    <td className="px-5 py-4"><span className={`rounded-full px-2 py-1 text-xs font-bold ${gap.priority==='High'?'bg-red-50 text-red-700':gap.priority==='Medium'?'bg-amber-50 text-amber-700':'bg-emerald-50 text-emerald-700'}`}>{gap.priority}</span></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        </>
      ) : <EmptyState title="No career data" text="Career requirements are not available yet." />}
    </div>
  );
}
