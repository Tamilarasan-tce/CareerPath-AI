import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AppLayout from './layouts/AppLayout';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Assessment from './pages/Assessment';
import Careers from './pages/Careers';
import GapAnalysis from './pages/GapAnalysis';
import Roadmap from './pages/Roadmap';
import History from './pages/History';
import Settings from './pages/Settings';
import Admin from './pages/Admin';

function Protected() {
  const {user,loading}=useAuth();
  if (loading) return <div className="grid min-h-screen place-items-center">Loading...</div>;
  return user ? <Outlet/> : <Navigate to="/login" replace/>;
}
function AdminProtected() {
  const {user}=useAuth();
  return user?.role==='admin' ? <Outlet/> : <Navigate to="/dashboard" replace/>;
}
export default function App(){
  return <AuthProvider><BrowserRouter><Routes>
    <Route path="/login" element={<AuthPage mode="login"/>}/>
    <Route path="/register" element={<AuthPage mode="register"/>}/>
    <Route element={<Protected/>}><Route element={<AppLayout/>}>
      <Route path="/" element={<Navigate to="/dashboard" replace/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/profile" element={<Profile/>}/>
      <Route path="/assessment" element={<Assessment/>}/>
      <Route path="/careers" element={<Careers/>}/>
      <Route path="/gap-analysis" element={<GapAnalysis/>}/>
      <Route path="/roadmap" element={<Roadmap/>}/>
      <Route path="/history" element={<History/>}/>
      <Route path="/settings" element={<Settings/>}/>
      <Route element={<AdminProtected/>}><Route path="/admin" element={<Admin/>}/></Route>
    </Route></Route>
    <Route path="*" element={<Navigate to="/dashboard" replace/>}/>
  </Routes></BrowserRouter></AuthProvider>;
}
