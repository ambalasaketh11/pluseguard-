
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { BPAnalysisForm } from './components/BPAnalysisForm';
import { Assistant } from './components/Assistant';
import { HeartPulse, Lock, Mail, ArrowRight, Activity, ShieldCheck, Zap } from 'lucide-react';

const LoginPage = ({ onLogin }: { onLogin: (name: string, email: string) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin("Health User", email || "user@example.com");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row overflow-hidden">
      {/* Left - Visual Content */}
      <div className="hidden md:flex md:w-1/2 bg-red-500 relative flex-col justify-center p-16 text-white">
        <div className="absolute top-12 left-12 flex items-center gap-3">
          <HeartPulse className="w-10 h-10" />
          <span className="text-3xl font-black tracking-tighter italic">PULSEGUARD</span>
        </div>
        
        <div className="space-y-8 relative z-10 max-w-lg">
          <h1 className="text-6xl font-black leading-none">Intelligent Cardio Analysis.</h1>
          <p className="text-xl text-red-100 font-medium">Empowering millions with AI-driven blood pressure prediction and personalized health precautions.</p>
          
          <div className="grid grid-cols-2 gap-6 pt-12">
            {[
              { label: 'Real-time Tracking', icon: Activity },
              { label: 'Gemini-Powered', icon: Zap },
              { label: 'Risk Prediction', icon: ShieldCheck },
              { label: 'Secure Data', icon: Lock }
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                <feature.icon className="w-6 h-6" />
                <span className="font-bold text-sm">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Decor */}
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-red-600/50 to-transparent pointer-events-none" />
      </div>

      {/* Right - Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md space-y-8 bg-white p-10 rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 animate-in fade-in zoom-in-95 duration-700">
          <div className="text-center md:hidden mb-8">
            <div className="inline-flex bg-red-500 p-3 rounded-2xl mb-4">
              <HeartPulse className="text-white w-8 h-8" />
            </div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">PULSEGUARD AI</h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-slate-900">Welcome Back</h2>
            <p className="text-slate-500">Sign in to monitor your cardiovascular vitals.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all text-black"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900 ml-1">Security Key</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all text-black"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded text-red-500 focus:ring-red-500 border-slate-300" />
                <span className="text-sm text-slate-600 font-medium">Stay active</span>
              </label>
              <button type="button" className="text-sm text-red-600 font-bold hover:underline">Reset key?</button>
            </div>

            <button 
              disabled={loading}
              className="w-full group relative flex items-center justify-center gap-2 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-black transition-all shadow-xl shadow-slate-200 disabled:opacity-70"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Connect System <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-slate-500 text-sm">
              New to PulseGuard? <button className="text-red-600 font-bold hover:underline">Get System Access</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (name: string, email: string) => {
    setUser({ name, email });
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      onLogout={handleLogout}
      user={user}
    >
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'analysis' && <BPAnalysisForm />}
      {activeTab === 'assistant' && <Assistant />}
    </Layout>
  );
};

export default App;
