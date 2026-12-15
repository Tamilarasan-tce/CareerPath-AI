import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Loading, ErrorBox } from '../components/UI';

export default function Profile(){
 const {setUser}=useAuth();const [form,setForm]=useState(null);const [error,setError]=useState('');const [saved,setSaved]=useState(false);
 useEffect(()=>{api.get('/users/profile').then(r=>setForm({...r.data,interests:(r.data.interests||[]).join(', ')})).catch(e=>setError(e.response?.data?.message||'Unable to load profile'))},[]);
 const set=k=>e=>setForm({...form,[k]:e.target.value});
 const submit=async e=>{e.preventDefault();setSaved(false);setError('');try{const r=await api.put('/users/profile',{...form,interests:form.interests.split(',').map(x=>x.trim()).filter(Boolean)});setUser(r.data);setSaved(true)}catch(e){setError(e.response?.data?.message||'Unable to save profile')}};
 if(!form&&!error)return <Loading text="Loading profile..."/>;
 return <div className="mx-auto max-w-3xl"><div className="mb-6"><p className="text-sm font-semibold text-indigo-600">MY PROFILE</p><h1 className="mt-1 text-3xl font-bold">Personal information</h1></div><form onSubmit={submit} className="card p-6"><ErrorBox message={error}/>{saved&&<div className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Profile saved successfully.</div>}<div className="grid gap-4 md:grid-cols-2"><div><label className="label">Full name</label><input className="field" value={form?.name||''} onChange={set('name')}/></div><div><label className="label">Email</label><input className="field bg-slate-50" value={form?.email||''} disabled/></div><div><label className="label">Education level</label><select className="field" value={form?.education||''} onChange={set('education')}><option value="">Select level</option><option>High School</option><option>Undergraduate</option><option>Postgraduate</option><option>Working Professional</option></select></div><div><label className="label">Field of study</label><input className="field" value={form?.fieldOfStudy||''} onChange={set('fieldOfStudy')}/></div></div><label className="label mt-4">Interests</label><input className="field" value={form?.interests||''} onChange={set('interests')} placeholder="coding, design, data"/><label className="label mt-4">Career goals</label><textarea className="field" rows="4" value={form?.careerGoals||''} onChange={set('careerGoals')}/><button className="btn-primary mt-5">Save changes</button></form></div>;
}
