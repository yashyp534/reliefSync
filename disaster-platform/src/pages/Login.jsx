import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Users, Heart, ArrowRight, Loader2 } from 'lucide-react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('government'); // 'government' or 'ngo'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Fetch user role from Firestore to verify
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (userData.role === role) {
          if (role === 'ngo') navigate('/ngo-dashboard');
          else if (role === 'volunteer') navigate('/volunteer-dashboard');
          else navigate('/dashboard');
        } else {
          setError(`Invalid role selection. This account is registered as ${userData.role}.`);
        }
      } else {
        setError('User profile not found in database.');
      }
    } catch (err) {
      console.error(err);
      if (err.code === 'unavailable') {
        setError('Network error: Database is unreachable. Please check your connection.');
      } else if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setError('Invalid email or password.');
      } else {
        setError('Failed to log in. Please check your credentials and connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#FAFAFA] font-sans">
      {/* Left side - Branding/Info */}
      <div className="hidden lg:flex lg:w-1/2 bg-brand-dark flex-col justify-between p-12 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-brand-blue/40 to-transparent blur-3xl mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-brand-accent/30 to-transparent blur-3xl mix-blend-screen pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <Link to="/" className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity">
              <span className="text-brand-dark font-bold text-2xl leading-none">R</span>
            </Link>
            <span className="text-2xl font-bold text-white tracking-tight">RELIEFSYNC</span>
          </div>

          <div className="max-w-md">
            <h1 className="text-4xl font-bold text-white leading-tight mb-6 tracking-tight">
              Centralized command for rapid disaster response.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              A unified platform to coordinate ground efforts, analyze intelligence reports, and deploy resources efficiently across all active zones.
            </p>
            
            <div className="space-y-4">
              {[
                'Real-time incident mapping and tracking',
                'AI-powered intelligence extraction from reports',
                'Secure communication between NGOs and Government'
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                   <div className="w-5 h-5 rounded-full bg-brand-blue/50 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                   </div>
                   <span className="text-slate-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 text-slate-400 text-sm">
          &copy; 2026 RELIEFSYNC Platform. All rights reserved.
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
            <Link to="/" className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-2xl leading-none">R</span>
            </Link>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">RELIEFSYNC</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">Welcome back</h2>
            <p className="text-slate-500 text-sm">Please enter your details to sign in.</p>
          </div>

          {/* Role Selector */}
          <div className="flex bg-slate-100 p-1 rounded-xl mb-6 border border-slate-200/60 flex-wrap sm:flex-nowrap">
            <button
              onClick={() => setRole('government')}
              type="button"
              className={`flex-1 py-2.5 px-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                role === 'government' ? 'bg-white text-slate-900 shadow-[0_1px_3px_rgba(0,0,0,0.1)]' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Shield className="w-4 h-4" /> <span className="hidden sm:inline">Gov </span>Admin
            </button>
            <button
              onClick={() => setRole('ngo')}
              type="button"
              className={`flex-1 py-2.5 px-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                role === 'ngo' ? 'bg-white text-slate-900 shadow-[0_1px_3px_rgba(0,0,0,0.1)]' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Users className="w-4 h-4" /> NGO
            </button>
            <button
              onClick={() => setRole('volunteer')}
              type="button"
              className={`flex-1 py-2.5 px-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                role === 'volunteer' ? 'bg-white text-slate-900 shadow-[0_1px_3px_rgba(0,0,0,0.1)]' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Heart className="w-4 h-4" /> Volunteer
            </button>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-600"></div>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="name@example.com"
                disabled={loading}
              />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <a href="#" className="text-sm font-medium text-brand-blue hover:text-[#152e6d] transition-colors">Forgot password?</a>
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                disabled={loading}
              />
            </div>

            <div className="pt-2">
               <button 
                 type="submit" 
                 disabled={loading}
                 className="w-full bg-slate-900 hover:bg-black disabled:bg-slate-400 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-sm group"
               >
                 {loading ? (
                   <>
                     <Loader2 className="w-4 h-4 animate-spin" />
                     Signing in...
                   </>
                 ) : (
                   <>
                     Sign In
                     <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </>
                 )}
               </button>
            </div>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            Don't have an account? <Link to="/register" className="font-semibold text-slate-900 hover:underline">Register here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
