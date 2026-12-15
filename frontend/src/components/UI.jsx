import { AlertCircle, LoaderCircle } from 'lucide-react';

export function Loading({ text='Loading...' }) {
  return <div role="status" className="flex min-h-64 flex-col items-center justify-center gap-3 text-slate-400"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300"><LoaderCircle className="animate-spin" size={22}/></span><span className="text-sm">{text}</span></div>;
}
export function ErrorBox({ message }) {
  if (!message) return null;
  return <div role="alert" className="mb-4 flex items-start gap-2 rounded-xl border border-red-900 bg-red-950/50 px-4 py-3 text-sm text-red-300"><AlertCircle size={18}/><span>{message}</span></div>;
}
export function EmptyState({ title, text }) {
  return <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 px-5 py-12 text-center"><p className="font-semibold text-slate-200">{title}</p><p className="mt-1 text-sm text-slate-400">{text}</p></div>;
}
