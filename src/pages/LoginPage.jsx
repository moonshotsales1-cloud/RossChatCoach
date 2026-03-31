import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function LoginPage({ isSignUp: defaultSignUp = false }) {
  const location = useLocation();
  const [isSignUp, setIsSignUp] = useState(defaultSignUp || location.pathname === '/signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isSignUp) {
        if (password !== confirmPassword) { setError('Passwords do not match'); setLoading(false); return; }
        await signup(email, password, fullName);
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err?.message || 'Authentication failed');
    }
    setLoading(false);
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-6 text-on-surface relative overflow-hidden">
      {/* Ambient Background Layer */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-surface to-surface-container">
        <div className="absolute bg-primary w-[500px] h-[500px] top-[-10%] left-[-10%] rounded-full blur-[80px] opacity-[0.15]" />
        <div className="absolute bg-tertiary w-[600px] h-[600px] bottom-[-20%] right-[-10%] rounded-full blur-[80px] opacity-[0.15]" />
        <div className="absolute bg-secondary w-[400px] h-[400px] top-[20%] right-[10%] rounded-full blur-[80px] opacity-[0.15]" />
        <div className="absolute bg-primary-container w-[300px] h-[300px] bottom-[10%] left-[20%] rounded-full blur-[80px] opacity-[0.15]" />
      </div>

      {/* Auth Card */}
      <main className="relative w-full max-w-[480px]">
        <div className="bg-surface-container-low/40 backdrop-blur-3xl rounded-xl p-10 shadow-2xl border-t border-l border-white/10 relative overflow-hidden">
          {/* Card Header */}
          <div className="flex flex-col items-center mb-12 relative z-10">
            <div className="w-16 h-16 bg-surface-container-highest/60 backdrop-blur-md rounded-full flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(129,236,255,0.2)] border border-white/5">
              <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>forum</span>
            </div>
            <h1 className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container mb-2">
              Ross AI Coach
            </h1>
            <p className="text-on-surface-variant font-medium text-sm tracking-wide uppercase">The Ethereal Mentor</p>
          </div>

          {/* Login/Signup Form */}
          <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
            {isSignUp && (
              <div className="space-y-2">
                <label className="block text-xs font-bold tracking-widest text-tertiary uppercase ml-1">Full Name</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-outline text-lg group-focus-within:text-primary transition-colors">person</span>
                  </div>
                  <input
                    className="w-full bg-surface-container-lowest/20 border-0 rounded-lg py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 backdrop-blur-sm transition-all shadow-inner"
                    placeholder="John Doe"
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="block text-xs font-bold tracking-widest text-tertiary uppercase ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline text-lg group-focus-within:text-primary transition-colors">alternate_email</span>
                </div>
                <input
                  className="w-full bg-surface-container-lowest/20 border-0 rounded-lg py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 backdrop-blur-sm transition-all shadow-inner"
                  placeholder="name@domain.com"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="block text-xs font-bold tracking-widest text-tertiary uppercase">Password</label>
                {!isSignUp && <a className="text-xs font-semibold text-primary/70 hover:text-primary transition-colors cursor-pointer">Forgot?</a>}
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline text-lg group-focus-within:text-primary transition-colors">lock</span>
                </div>
                <input
                  className="w-full bg-surface-container-lowest/20 border-0 rounded-lg py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 backdrop-blur-sm transition-all shadow-inner"
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            {isSignUp && (
              <div className="space-y-2">
                <label className="block text-xs font-bold tracking-widest text-tertiary uppercase ml-1">Confirm Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-outline text-lg group-focus-within:text-primary transition-colors">lock</span>
                  </div>
                  <input
                    className="w-full bg-surface-container-lowest/20 border-0 rounded-lg py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 backdrop-blur-sm transition-all shadow-inner"
                    placeholder="••••••••"
                    type="password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}
            {error && <p className="text-error text-sm text-center">{error}</p>}
            <button
              className="w-full py-4 bg-gradient-to-r from-primary to-inverse-primary rounded-xl font-bold text-on-primary-container shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-8 relative group overflow-hidden disabled:opacity-50"
              type="submit"
              disabled={loading}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </span>
            </button>
          </form>

          {/* Social Auth */}
          <div className="mt-10 pt-8 border-t border-white/5 relative z-10">
            <p className="text-center text-on-surface-variant text-sm mb-6">Or continue with</p>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-highest/40 hover:bg-surface-container-highest/60 border border-white/5 rounded-lg transition-colors">
                <span className="text-sm font-semibold">Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-highest/40 hover:bg-surface-container-highest/60 border border-white/5 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-on-surface" style={{ fontVariationSettings: "'FILL' 1" }}>phone_iphone</span>
                <span className="text-sm font-semibold">Apple</span>
              </button>
            </div>
          </div>

          {/* Toggle */}
          <div className="mt-10 text-center relative z-10">
            <p className="text-on-surface-variant text-sm">
              {isSignUp ? 'Already have an account?' : 'New to Ross AI?'}
              <button className="ml-1 text-secondary font-bold hover:underline transition-all" onClick={() => setIsSignUp(!isSignUp)}>
                {isSignUp ? 'Sign In' : 'Create Account'}
              </button>
            </p>
          </div>

          {/* Decorative Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 blur-[60px] rounded-full" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-tertiary/20 blur-[60px] rounded-full" />
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex justify-center items-center gap-8 opacity-40">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-xs">verified_user</span>
            <span className="text-[10px] font-bold tracking-widest uppercase">Secure Storage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-xs">auto_awesome</span>
            <span className="text-[10px] font-bold tracking-widest uppercase">AI-Optimized</span>
          </div>
        </div>
      </main>

      {/* Footer Links */}
      <div className="fixed bottom-8 right-8 flex gap-4 text-xs font-medium text-on-surface-variant opacity-60">
        <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
        <span>•</span>
        <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
      </div>
    </div>
  );
}
