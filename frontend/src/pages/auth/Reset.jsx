import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../../lib/api';
import { useToast } from '../../components/toast/ToastProvider';

export default function Reset(){
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState(false);
  const { toast } = useToast();

  const token = searchParams.get('token');

  React.useEffect(() => {
    if (!token) {
      setError('Invalid reset link');
    }
  }, [token]);

  async function onSubmit(e){
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await api.post('/auth/reset-password', { token, password });
      setSuccess(true);
      toast('Password reset successful! Please login.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError('Failed to reset password. Link may be expired.');
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center p-2 sm:p-4 md:p-8 relative overflow-hidden">
        <div className="max-w-md mx-auto w-full animate-fade-in relative">
          <h1 className="text-4xl font-extrabold text-primary mb-8 text-center drop-shadow-lg">Password Reset</h1>
          <div className="grid gap-4 md:gap-6 bg-white/80 p-4 md:p-6 rounded-2xl shadow-lg text-center">
            <p className="text-green-600 text-lg">Password reset successful!</p>
            <p className="text-gray-600">Redirecting to login...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-2 sm:p-4 md:p-8 relative overflow-hidden">
      {/* Animated SVG background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 600 400" fill="none" className="w-full h-full animate-fade-in">
          <defs>
            <radialGradient id="resetBgGrad" cx="50%" cy="50%" r="60%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.2" />
            </radialGradient>
          </defs>
          <ellipse cx="300" cy="200" rx="220" ry="90" fill="url(#resetBgGrad)" />
          <ellipse cx="160" cy="100" rx="32" ry="14" fill="#4f46e5" opacity="0.13">
            <animate attributeName="rx" values="32;48;32" dur="3s" repeatCount="indefinite" />
          </ellipse>
          <ellipse cx="440" cy="320" rx="24" ry="10" fill="#06b6d4" opacity="0.13">
            <animate attributeName="ry" values="10;22;10" dur="2.5s" repeatCount="indefinite" />
          </ellipse>
          <circle cx="100" cy="340" r="10" fill="#4f46e5" opacity="0.18">
            <animate attributeName="r" values="10;18;10" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="520" cy="60" r="8" fill="#06b6d4" opacity="0.18">
            <animate attributeName="r" values="8;16;8" dur="2.8s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
      <div className="max-w-md mx-auto w-full animate-fade-in relative">
        {/* Back button at top left of viewport */}
        <button
          onClick={()=>navigate('/login')}
          className="fixed left-6 top-6 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-glow hover:scale-105 transition-transform text-base flex items-center gap-2 z-20"
          style={{ minWidth: 80 }}
        >
          <span className="text-lg">←</span> <span>Back</span>
        </button>
        <h1 className="text-4xl font-extrabold text-primary mb-8 text-center drop-shadow-lg">Reset Password</h1>
        <form className="grid gap-4 md:gap-6 bg-white/80 p-4 md:p-6 rounded-2xl shadow-lg" onSubmit={onSubmit}>
          <input
            type="password"
            value={password}
            onChange={e=>setPassword(e.target.value)}
            className="p-3 md:p-4 rounded border border-primary bg-white focus:ring-2 focus:ring-primary w-full"
            placeholder="New Password"
            required
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={e=>setConfirmPassword(e.target.value)}
            className="p-3 md:p-4 rounded border border-primary bg-white focus:ring-2 focus:ring-primary w-full"
            placeholder="Confirm New Password"
            required
          />
          <button disabled={loading || !token} className="px-4 md:px-6 py-2 md:py-3 rounded-full bg-primary text-white font-bold shadow-glow hover:scale-105 transition-transform">
            {loading? 'Resetting…' : 'Reset Password'}
          </button>
          {error && <p className="text-red-400 text-base">{error}</p>}
        </form>
      </div>
    </div>
  )
}
