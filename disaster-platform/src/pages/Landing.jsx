import { Link } from 'react-router-dom';
import { Shield, Activity, Brain, ArrowRight } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl leading-none">R</span>
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">RELIEFSYNC</span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
                Login
              </Link>
              <Link to="/register" className="bg-brand-blue hover:bg-[#152e6d] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm">
                Register
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Smart Coordination for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-accent">Faster Disaster Recovery</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500 mb-10">
            A centralized platform connecting Government agencies, NGOs, and Volunteers to improve coordination during post-disaster rehabilitation and eliminate duplication of work.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register" className="bg-brand-blue hover:bg-[#152e6d] text-white px-8 py-3.5 rounded-xl text-base font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2">
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/login" className="bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 px-8 py-3.5 rounded-xl text-base font-bold transition-all shadow-sm">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Powerful Features for Effective Response</h2>
            <p className="mt-4 text-lg text-slate-500">Everything you need to manage disaster relief efforts efficiently.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center mb-6">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Real-time Coordination</h3>
              <p className="text-slate-500 leading-relaxed">
                Seamlessly connect government admins, NGO workers, and volunteers on the ground with live updates and dynamic task assignment.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 text-brand-accent rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Analytics</h3>
              <p className="text-slate-500 leading-relaxed">
                Gain deep insights into resource allocation, task progress, and overall impact with interactive charts and automated reporting.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AI-based Insights</h3>
              <p className="text-slate-500 leading-relaxed">
                Leverage historical data and machine learning to predict resource needs and get actionable suggestions for current active zones.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-10 text-center">
        <p className="text-slate-500 font-medium">&copy; 2026 RELIEFSYNC. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Landing;
