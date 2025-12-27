
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Campaign, AIStrategy } from '../types';
import { getCampaignStrategy } from '../services/geminiService';
import { ArrowLeft, Sparkles, Send, CheckCircle2, AlertCircle, Info } from 'lucide-react';

const CampaignDetails: React.FC<{ campaigns: Campaign[] }> = ({ campaigns }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [strategy, setStrategy] = useState<AIStrategy | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [applied, setApplied] = useState(false);

  const campaign = campaigns.find(c => c.id === id);

  useEffect(() => {
    if (campaign) {
      fetchAIStrategy();
    }
  }, [id]);

  const fetchAIStrategy = async () => {
    if (!campaign) return;
    setLoadingAI(true);
    const data = await getCampaignStrategy(campaign);
    setStrategy(data);
    setLoadingAI(false);
  };

  if (!campaign) {
    return <div className="p-12 text-center text-slate-500">Campaign not found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Back to discovery</span>
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="h-64 relative">
              <img 
                src={`https://picsum.photos/seed/${campaign.id}/1200/600`} 
                alt={campaign.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase tracking-widest">
                      {campaign.category}
                    </span>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                      {campaign.platform}
                    </span>
                  </div>
                  <h1 className="text-3xl font-extrabold text-white">{campaign.title}</h1>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-8">
              <section>
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Info size={20} className="text-indigo-500" />
                  About the Campaign
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {campaign.description}
                </p>
              </section>

              <div className="grid sm:grid-cols-2 gap-8 border-t border-slate-100 pt-8">
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Target Audience</h4>
                  <p className="text-slate-900 font-semibold">{campaign.targetAudience}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Estimated Budget</h4>
                  <p className="text-slate-900 font-semibold">{campaign.budget}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Campaign Duration</h4>
                  <p className="text-slate-900 font-semibold">{campaign.duration}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Launch Date</h4>
                  <p className="text-slate-900 font-semibold">{new Date(campaign.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* AI Insights Card */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
            <Sparkles className="absolute -right-8 -top-8 text-indigo-500 opacity-20" size={200} />
            <div className="relative z-10 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">TrendSphere AI Intelligence</h3>
                    <p className="text-indigo-300 text-sm">Powered by Gemini 3</p>
                  </div>
                </div>
                {loadingAI && <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>}
              </div>

              {strategy ? (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <section>
                    <h4 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-3">AI Analysis</h4>
                    <p className="text-slate-300 italic leading-relaxed">"{strategy.summary}"</p>
                  </section>

                  <div className="grid md:grid-cols-2 gap-8">
                    <section>
                      <h4 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-3">Target Influencers</h4>
                      <ul className="space-y-2">
                        {strategy.influencerProfiles.map((p, i) => (
                          <li key={i} className="flex items-center gap-2 text-slate-300">
                            <CheckCircle2 size={16} className="text-indigo-500" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                    <section>
                      <h4 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-3">Content Strategy</h4>
                      <ul className="space-y-2">
                        {strategy.contentIdeas.map((p, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-300">
                            <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold mt-0.5">{i+1}</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-slate-500">
                  Initializing AI Analysis Engine...
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm sticky top-24">
            <h3 className="text-xl font-bold mb-6">Take Action</h3>
            <div className="space-y-4">
              {!applied ? (
                <button 
                  onClick={() => setApplied(true)}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg transition-all shadow-lg shadow-indigo-100"
                >
                  <Send size={20} />
                  <span>Apply Now</span>
                </button>
              ) : (
                <div className="p-4 bg-green-50 border border-green-100 rounded-2xl flex items-center gap-3 text-green-700 animate-in zoom-in duration-300">
                  <CheckCircle2 size={24} />
                  <div className="font-bold">Application Sent!</div>
                </div>
              )}
              
              <button className="w-full py-4 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-2xl font-bold transition-all border border-slate-100">
                Contact Owner
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4">Quick Insights</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Active Applicants</span>
                  <span className="font-bold bg-slate-100 px-2 py-0.5 rounded">12</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Popularity Score</span>
                  <span className="font-bold text-green-600">High</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Payment Terms</span>
                  <span className="font-bold">7-Day Payout</span>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex gap-3">
              <AlertCircle size={20} className="text-indigo-600 shrink-0" />
              <p className="text-xs text-indigo-700 leading-relaxed">
                Applying to this campaign will share your profile stats and previous portfolio with the brand owner.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;
