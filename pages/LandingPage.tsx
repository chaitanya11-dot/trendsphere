
import React from 'react';
import { UserRole } from '../types';
import { Megaphone, Users, LineChart, Zap, ChevronRight, Sparkles } from 'lucide-react';

interface LandingPageProps {
  onLogin: (role: UserRole) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40 bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-0 translate-y-24 -translate-x-24 w-[600px] h-[600px] bg-violet-50 rounded-full blur-3xl opacity-60"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold mb-8 animate-bounce">
              <Sparkles size={16} />
              <span>AI-Powered Campaign Matching</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-8">
              Bridge the Gap Between <span className="text-indigo-600">Brands</span> & <span className="text-violet-600">Influence</span>
            </h1>
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              TrendSphere is the ultimate marketplace for product owners to find authentic voices and for influencers to discover meaningful campaigns.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => onLogin(UserRole.PRODUCT_OWNER)}
                className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg shadow-xl shadow-indigo-200 transition-all transform hover:-translate-y-1"
              >
                I'm a Brand Owner
              </button>
              <button 
                onClick={() => onLogin(UserRole.INFLUENCER)}
                className="px-8 py-4 bg-white border-2 border-slate-200 hover:border-indigo-600 text-slate-800 rounded-xl font-bold text-lg transition-all transform hover:-translate-y-1"
              >
                I'm an Influencer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why TrendSphere?</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Our platform streamlines the entire marketing lifecycle with intelligent tools and real-time metrics.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Megaphone,
                title: "Launch in Minutes",
                desc: "Post your campaign details and let influencers discover your brand instantly.",
                color: "bg-blue-100 text-blue-600"
              },
              {
                icon: Users,
                title: "Authentic Matching",
                desc: "Connect with agents who align with your brand values and target audience.",
                color: "bg-purple-100 text-purple-600"
              },
              {
                icon: LineChart,
                title: "Track Success",
                desc: "Real-time dashboards show you reach, engagement, and conversion metrics.",
                color: "bg-green-100 text-green-600"
              }
            ].map((f, i) => (
              <div key={i} className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center mb-6`}>
                  <f.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale">
            <div className="text-2xl font-bold">BRANDY</div>
            <div className="text-2xl font-bold italic">TechFlow</div>
            <div className="text-2xl font-bold tracking-widest">ECO-SYS</div>
            <div className="text-2xl font-bold uppercase">Modernize</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-slate-400">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-white">
            <Zap className="fill-indigo-500 text-indigo-500" />
            <span className="text-xl font-bold tracking-tight">TrendSphere</span>
          </div>
          <div className="flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Documentation</a>
          </div>
          <div className="text-sm">
            © 2024 TrendSphere Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
