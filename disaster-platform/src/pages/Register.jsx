import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Users, Heart, ArrowRight, Loader2 } from 'lucide-react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('volunteer'); // 'government', 'ngo', or 'volunteer'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    organization: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // Create user document in Firestore
      const userData = {
        name: formData.name,
        email: formData.email,
        role: role,
        createdAt: new Date().toISOString()
      };

      if (role === 'ngo') {
        userData.organization = formData.organization;
      }

      try {
        const setDocPromise = setDoc(doc(db, 'users', user.uid), userData);
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('firestore_timeout')), 5000)
        );
        await Promise.race([setDocPromise, timeoutPromise]);
      } catch (dbErr) {
        console.warn("Could not save user profile to Firestore (possibly offline or DB not created):", dbErr);
        // We still continue to navigate since the auth account was created
      }

      // Navigate based on role
      if (role === 'government') navigate('/dashboard');
      else if (role === 'ngo') navigate('/ngo-dashboard');
      else navigate('/volunteer-dashboard');

    } catch (err) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
        setError('An account with this email already exists.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password should be at least 6 characters.');
      } else {
        setError('Failed to register. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#FAFAFA] font-sans">
      {/* Left side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 mb-10 justify-center lg:justify-start">
            <Link to="/" className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center shadow-md hover:opacity-90 transition-opacity">
              <span className="text-white font-bold text-2xl leading-none">R</span>
            </Link>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">RELIEFSYNC</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Create an account</h2>
            <p className="text-slate-500 text-sm">Join the coordination platform today.</p>
          </div>

          {/* Role Selector */}
          <div className="flex bg-slate-100 p-1 rounded-xl mb-6 border border-slate-200/60 flex-wrap sm:flex-nowrap">
            <button
              onClick={() => setRole('government')}
              type="button"
              className={`flex-1 py-2.5 px-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                role === 'government' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Shield className="w-4 h-4" /> <span className="hidden sm:inline">Gov </span>Admin
            </button>
            <button
              onClick={() => setRole('ngo')}
              type="button"
              className={`flex-1 py-2.5 px-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                role === 'ngo' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Users className="w-4 h-4" /> NGO
            </button>
            <button
              onClick={() => setRole('volunteer')}
              type="button"
              className={`flex-1 py-2.5 px-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                role === 'volunteer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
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

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
              <input 
                type="text" 
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                placeholder="John Doe"
                disabled={loading}
              />
            </div>

            {role === 'ngo' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Organization Name</label>
                <input 
                  type="text" 
                  name="organization"
                  required
                  value={formData.organization}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Relief Foundation Inc."
                  disabled={loading}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
              <input 
                type="email" 
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="name@example.com"
                disabled={loading}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <input 
                type="password" 
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                placeholder="••••••••"
                minLength={6}
                disabled={loading}
              />
              <p className="mt-1.5 text-xs text-slate-500">Must be at least 6 characters.</p>
            </div>

            <div className="pt-2">
               <button 
                 type="submit" 
                 disabled={loading}
                 className="w-full bg-brand-blue hover:bg-[#152e6d] disabled:bg-slate-400 text-white py-3 rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
               >
                 {loading ? (
                   <>
                     <Loader2 className="w-4 h-4 animate-spin" />
                     Creating account...
                   </>
                 ) : (
                   <>
                     Create Account
                     <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </>
                 )}
               </button>
            </div>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            Already have an account? <Link to="/login" className="font-semibold text-brand-blue hover:underline">Sign in</Link>
          </div>
        </div>
      </div>

      {/* Right side - Branding/Info */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 flex-col justify-between p-12 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 -translate-y-12 -translate-x-1/3 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-brand-blue/30 to-transparent blur-3xl mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 translate-y-1/3 translate-x-1/3 w-[600px] h-[600px] rounded-full bg-gradient-to-tl from-brand-accent/20 to-transparent blur-3xl mix-blend-screen pointer-events-none"></div>

        <div className="relative z-10 flex flex-col justify-center h-full max-w-md mx-auto">
          <div className="mb-8">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-sm font-medium mb-6 border border-white/20 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Active Network
             </div>
             <h2 className="text-4xl font-bold text-white leading-tight mb-6">
                Join a network of responders making a real difference.
             </h2>
             <p className="text-lg text-slate-300 leading-relaxed">
                Whether you're a government official coordinating a region, an NGO distributing supplies, or a volunteer ready to help on the ground, RELIEFSYNC connects you instantly.
             </p>
          </div>
          
          <div className="space-y-6">
             <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                   <Shield className="w-5 h-5" />
                </div>
                <div>
                   <h4 className="text-white font-medium mb-1">Government Agencies</h4>
                   <p className="text-sm text-slate-400">Oversee operations, declare zones, and allocate major resources.</p>
                </div>
             </div>
             
             <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                   <Users className="w-5 h-5" />
                </div>
                <div>
                   <h4 className="text-white font-medium mb-1">NGOs</h4>
                   <p className="text-sm text-slate-400">Manage supply chains, report ground truth, and mobilize teams.</p>
                </div>
             </div>
             
             <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                   <Heart className="w-5 h-5" />
                </div>
                <div>
                   <h4 className="text-white font-medium mb-1">Volunteers</h4>
                   <p className="text-sm text-slate-400">Register for tasks, assist locally, and track your impact history.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
