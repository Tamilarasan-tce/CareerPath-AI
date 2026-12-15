import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Loading, ErrorBox, EmptyState } from '../components/UI';

export default function History(){
 const [history,setHistory]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState('');
 useEffect(()=>{api.get('/assessments/history').then(r=>setHistory(r.data)).catch(e=>setError(e.response?.data?.message||'Unable to load history')).finally(()=>setLoading(false))},[]);
 if(loading)return <Loading text="Loading assessment history..."/>;
 return <div><div className="mb-6 flex items-end justify-between"><div><p className="text-sm font-semibold text-indigo-600">ASSESSMENT HISTORY</p><h1 className="mt-1 text-3xl font-bold">Completed assessments</h1></div><Link to="/assessment" className="btn-primary">Take assessment</Link></div><ErrorBox message={error}/>{history.length?<div className="card overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-left"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-4">Category</th><th className="px-5 py-4">Score</th><th className="px-5 py-4">Correct</th><th className="px-5 py-4">Completed</th></tr></thead><tbody>{history.map(a=><tr key={a._id} className="border-t border-slate-100"><td className="px-5 py-4 font-semibold">{a.category}</td><td className="px-5 py-4"><span className="rounded-full bg-indigo-50 px-3 py-1 font-bold text-indigo-700">{a.score}%</span></td><td className="px-5 py-4">{a.correctAnswers}/{a.totalQuestions}</td><td className="px-5 py-4 text-slate-500">{new Date(a.completedAt).toLocaleString()}</td></tr>)}</tbody></table></div></div>:<EmptyState title="No assessment history" text="Complete an assessment to see it here."/>}</div>;
}
