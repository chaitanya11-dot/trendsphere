
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Campaign, Region } from '../types';
import { ArrowLeft, Save, Sparkles, AlertCircle, Globe } from 'lucide-react';

interface CreateCampaignProps {
  onAdd: (campaign: Campaign) => void;
}

const CreateCampaign: React.FC<CreateCampaignProps> = ({ onAdd }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetAudience: '',
    budget: '$500 - $1,000',
    duration: '30 Days',
    category: 'Technology',
    platform: 'Instagram',
    region: 'Global' as Region
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCampaign: Campaign = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      ownerId: 'user-1',
      createdAt: Date.now(),
      status: 'active',
      metrics: {
        reach: Math.floor(Math.random() * 5000) + 1000, // Initial seed metrics
        engagement: parseFloat((Math.random() * 5 + 1).toFixed(1)),
        impressions: Math.floor(Math.random() * 10000) + 2000,
        clicks: Math.floor(Math.random() * 500)
      }
    };
    onAdd(newCampaign);
    navigate('/');
  };

  const regions: Region[] = ['Global', 'India', 'North America', 'Europe', 'SE Asia', 'Middle East'];

  return (
    <div className="max-w-3xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Back</span>
      </button>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="bg-indigo-600 p-8 text-white relative">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">Create Global Campaign</h2>
            <p className="text-indigo-100 opacity-80">Target specific markets including India, Europe, or go Global.</p>
          </div>
          <Globe className="absolute right-8 top-1/2 -translate-y-1/2 text-indigo-400 opacity-20" size={120} />
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Campaign Title</label>
            <input 
              required
              type="text" 
              placeholder="e.g. Summer Tech Launch 2024"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Target Region</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.region}
                onChange={e => setFormData({...formData, region: e.target.value as Region})}
              >
                {regions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Platform</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.platform}
                onChange={e => setFormData({...formData, platform: e.target.value})}
              >
                <option>Instagram</option>
                <option>TikTok</option>
                <option>YouTube</option>
                <option>X (Twitter)</option>
                <option>Facebook</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Description</label>
            <textarea 
              required
              rows={4}
              placeholder="Describe your product and campaign objectives..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Category</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                <option>Technology</option>
                <option>Fashion</option>
                <option>Beauty</option>
                <option>Gaming</option>
                <option>Food & Beverage</option>
                <option>Lifestyle</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Budget Range</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: e.target.value})}
              >
                <option>$100 - $500</option>
                <option>$500 - $1,000</option>
                <option>$1,000 - $5,000</option>
                <option>$5,000+</option>
              </select>
            </div>
          </div>

          <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200 flex gap-3 text-indigo-800">
            <Sparkles className="shrink-0" size={20} />
            <p className="text-sm">Gemini AI will provide localized strategy insights based on your selected region ({formData.region}).</p>
          </div>

          <button 
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-100 transition-all active:scale-[0.98]"
          >
            <Save size={20} />
            <span>Launch Campaign</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCampaign;
