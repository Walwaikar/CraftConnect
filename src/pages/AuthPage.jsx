import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { googleProvider } from '../firebase/config.js';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async data => {
    try {
      if (mode === 'login') {
        await auth.signIn(data.email, data.password);
      } else {
        await auth.signUp(data.email, data.password);
      }
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Authentication error', error);
      alert(error.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await auth.signInWithGoogle(googleProvider);
      navigate(from, { replace: true });
    } catch (error) {
      console.error(error);
      alert('Google login failed.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto rounded-[2rem] bg-white shadow-soft border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="bg-brand-600 p-10 text-white flex flex-col justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-200">CraftConnect</p>
            <h1 className="text-4xl font-bold mt-6">Your trusted home services network.</h1>
            <p className="mt-4 text-slate-200">Sign in or create an account to browse professionals, request bookings, and track service history.</p>
          </div>
          <div className="space-y-3">
            <button onClick={() => setMode('login')} className={`w-full rounded-3xl px-5 py-3 ${mode === 'login' ? 'bg-white text-brand-600' : 'bg-brand-500/80 text-white'}`}>Login</button>
            <button onClick={() => setMode('signup')} className={`w-full rounded-3xl px-5 py-3 ${mode === 'signup' ? 'bg-white text-brand-600' : 'bg-brand-500/80 text-white'}`}>Signup</button>
          </div>
        </div>
        <div className="p-10">
          <h2 className="text-3xl font-semibold text-slate-900">{mode === 'login' ? 'Welcome back' : 'Join CraftConnect'}</h2>
          <p className="mt-3 text-slate-600">Use your email address or continue with Google.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <input type="email" {...register('email', { required: true })} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500" />
              {errors.email && <span className="text-sm text-red-600">Email is required.</span>}
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Password</span>
              <input type="password" {...register('password', { required: true, minLength: 6 })} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500" />
              {errors.password && <span className="text-sm text-red-600">Password must be at least 6 characters.</span>}
            </label>
            <button type="submit" className="w-full rounded-3xl bg-slate-900 text-white px-4 py-3 text-sm font-semibold hover:bg-slate-800 transition">{mode === 'login' ? 'Login' : 'Create account'}</button>
            <button type="button" onClick={handleGoogle} className="w-full rounded-3xl border border-slate-200 px-4 py-3 text-sm hover:bg-slate-100 transition">Continue with Google</button>
          </form>
        </div>
      </div>
    </div>
  );
}
