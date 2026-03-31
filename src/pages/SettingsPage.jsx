import { useState } from 'react';
import useAuth from '../hooks/useAuth';
import { updateUser } from '../services/auth.service';
import Modal from '../components/common/Modal';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || 'Alex Harrison');
  const [email, setEmail] = useState(user?.email || 'alex@ross-ai.io');
  const [password, setPassword] = useState('');
  const [theme, setTheme] = useState('dark');
  const [notifications, setNotifications] = useState({ reminders: true, insights: true, marketing: false });
  const [saving, setSaving] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  async function handleSave() {
    setSaving(true);
    try {
      await updateUser({ email, data: { full_name: fullName } });
      if (password) await updateUser({ password });
    } catch (err) {
      console.error('Save failed:', err);
    }
    setSaving(false);
  }

  function handleDiscard() {
    setFullName(user?.user_metadata?.full_name || 'Alex Harrison');
    setEmail(user?.email || 'alex@ross-ai.io');
    setPassword('');
  }

  return (
    <div className="pt-4 pb-24 max-w-6xl mx-auto">
      {/* Header */}
      <header className="mb-12">
        <span className="text-tertiary font-label text-sm tracking-[0.2em] uppercase font-bold mb-2 block">Account Configuration</span>
        <h1 className="text-5xl md:text-6xl font-headline font-bold tracking-tighter text-on-surface mb-4">Settings</h1>
        <p className="text-on-surface-variant text-lg max-w-xl font-light">Fine-tune your ethereal mentor experience. Your data, your privacy, your progress.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card rounded-lg p-8 flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
            <div className="relative group cursor-pointer mb-6">
              <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-primary to-tertiary">
                <div className="w-full h-full rounded-full border-4 border-surface overflow-hidden flex items-center justify-center bg-surface-container-highest">
                  <span className="material-symbols-outlined text-5xl text-on-surface-variant">person</span>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 bg-primary text-on-primary-container p-2 rounded-full shadow-lg border-2 border-surface">
                <span className="material-symbols-outlined text-sm">photo_camera</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-on-surface">{fullName}</h3>
            <p className="text-on-surface-variant text-sm mb-6">Joined March 2024</p>
            <button className="w-full py-3 px-6 bg-surface-container-highest rounded-xl text-on-surface font-medium hover:bg-surface-bright transition-colors border border-outline-variant/20 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[20px]">share</span>
              Share Profile
            </button>
          </div>

          {/* Theme Selector */}
          <div className="glass-card rounded-lg p-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-tertiary mb-4">Interface</h4>
            <div className="flex gap-4">
              <button onClick={() => setTheme('dark')} className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${theme === 'dark' ? 'bg-surface-container-low border border-primary/40 shadow-[0_0_10px_rgba(129,236,255,0.2)]' : 'bg-surface-container-highest border border-transparent hover:border-outline-variant'}`}>
                <span className={`material-symbols-outlined ${theme === 'dark' ? 'text-primary' : 'text-on-surface-variant'}`} style={{ fontVariationSettings: "'FILL' 1" }}>dark_mode</span>
                <span className={`text-xs font-bold ${theme === 'dark' ? 'text-primary' : 'text-on-surface-variant'}`}>Nocturnal</span>
              </button>
              <button onClick={() => setTheme('light')} className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${theme === 'light' ? 'bg-surface-container-low border border-primary/40 shadow-[0_0_10px_rgba(129,236,255,0.2)]' : 'bg-surface-container-highest border border-transparent hover:border-outline-variant'}`}>
                <span className={`material-symbols-outlined ${theme === 'light' ? 'text-primary' : 'text-on-surface-variant'}`}>light_mode</span>
                <span className={`text-xs font-bold ${theme === 'light' ? 'text-primary' : 'text-on-surface-variant'}`}>Luminous</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-8 space-y-8">
          {/* Personal Info */}
          <section className="glass-card rounded-lg overflow-hidden">
            <div className="px-8 py-6 border-b border-outline-variant/10 flex justify-between items-center">
              <h3 className="text-xl font-bold flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">person</span>
                Personal Information
              </h3>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant ml-1">Full Name</label>
                  <input className="w-full bg-surface-container-lowest/30 border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:border-primary/50 focus:ring-0 transition-all outline-none" type="text" value={fullName} onChange={e => setFullName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant ml-1">Email Address</label>
                  <input className="w-full bg-surface-container-lowest/30 border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:border-primary/50 focus:ring-0 transition-all outline-none" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-on-surface-variant ml-1">Account Password</label>
                <div className="relative flex items-center">
                  <input className="w-full bg-surface-container-lowest/30 border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:border-primary/50 focus:ring-0 transition-all outline-none" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••••••" />
                  <button className="absolute right-4 text-primary font-bold text-xs uppercase tracking-widest hover:brightness-125 transition-all">Update</button>
                </div>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section className="glass-card rounded-lg overflow-hidden">
            <div className="px-8 py-6 border-b border-outline-variant/10">
              <h3 className="text-xl font-bold flex items-center gap-3">
                <span className="material-symbols-outlined text-tertiary">notifications_active</span>
                Ethereal Alerts
              </h3>
            </div>
            <div className="p-8 space-y-2">
              {[
                { key: 'reminders', title: 'Session Reminders', desc: 'Get notified when your scheduled coach session is about to begin.' },
                { key: 'insights', title: 'Deep Insight Reports', desc: 'Weekly AI-generated performance summaries delivered to your inbox.' },
                { key: 'marketing', title: 'Marketing & News', desc: 'Stay updated with new features and ecosystem expansions.' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between py-4 group">
                  <div className="space-y-1">
                    <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-sm text-on-surface-variant">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={notifications[item.key]} onChange={e => setNotifications(prev => ({ ...prev, [item.key]: e.target.checked }))} />
                    <div className="w-12 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary shadow-inner" />
                  </label>
                </div>
              ))}
            </div>
          </section>

          {/* Action Footer */}
          <div className="flex items-center justify-end gap-6 pt-4">
            <button onClick={handleDiscard} className="text-on-surface-variant font-bold text-sm tracking-widest uppercase hover:text-white transition-colors">Discard Changes</button>
            <button onClick={handleSave} disabled={saving} className="px-10 py-4 bg-gradient-to-tr from-primary to-primary-container text-on-primary-container font-bold rounded-xl shadow-[0_10px_30px_rgba(0,227,253,0.3)] hover:scale-105 active:scale-95 transition-all disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>

          {/* Danger Zone */}
          <section className="glass-card rounded-lg border-error/20 p-8 mt-12 bg-error/5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <h4 className="text-error font-bold text-lg">Terminate Account</h4>
                <p className="text-sm text-on-surface-variant">Permanently delete all training data and session history. This cannot be undone.</p>
              </div>
              <button onClick={() => setShowDeleteModal(true)} className="px-6 py-3 border border-error/50 text-error font-bold rounded-xl hover:bg-error hover:text-white transition-all text-sm uppercase tracking-widest">
                Delete Account
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Delete Account?">
        <p className="text-on-surface-variant mb-8">This action is irreversible. All your training data, session history, and evaluations will be permanently deleted.</p>
        <div className="flex gap-4">
          <button onClick={() => setShowDeleteModal(false)} className="flex-1 py-3 rounded-xl border border-outline-variant hover:bg-surface-container-highest transition-all font-bold">Cancel</button>
          <button onClick={() => { setShowDeleteModal(false); logout(); }} className="flex-1 py-3 rounded-xl bg-error text-white font-bold hover:brightness-110 transition-all">Delete Forever</button>
        </div>
      </Modal>
    </div>
  );
}
