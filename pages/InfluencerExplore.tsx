
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Campaign, Region } from '../types';
import { Search, Filter, DollarSign, Calendar, MapPin, Globe, Zap, ExternalLink } from 'lucide-react';

const InfluencerExplore: React.FC<{ campaigns: Campaign[] }> = ({ campaigns }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [regionFilter, setRegionFilter] = useState('All');

  const filteredCampaigns = campaigns.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || c.category === categoryFilter;
    const matchesRegion = regionFilter === 'All' || c.region === regionFilter;
    return matchesSearch && matchesCategory && matchesRegion;
  });

  const regions: string[] = ['All', 'Global', 'India', 'North America', 'Europe', 'SE Asia', 'Middle East'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search campaigns, brands..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 text-slate-500 text-sm font-bold bg-white px-4 py-3 rounded-2xl border border-slate-200">
              <Filter size={18} />
              <span>Filters</span>
            </div>
            <select 
              className="px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 flex-1 md:flex-none"
              value={regionFilter}
              onChange={e => setRegionFilter(e.target.value)}
            >
              {regions.map(r => <option key={r} value={r}>{r === 'All' ? 'Everywhere' : r}</option>)}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['All', 'Technology', 'Fashion', 'Beauty', 'Gaming', 'Food & Beverage', 'Lifestyle'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-6 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all border ${
                categoryFilter === cat ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCampaigns.map((c) => (
          <div key={c.id} className="group bg-white rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden transform hover:-translate-y-1">
            <div className="h-44 bg-slate-900 relative overflow-hidden">
              <img 
                src={`https://picsum.photos/seed/${c.id}/800/400`} 
                alt={c.title}
                className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-black rounded-full uppercase tracking-widest border border-white/30">
                  {c.category}
                </span>
                <span className="px-3 py-1 bg-indigo-600/80 backdrop-blur-md text-white text-[10px] font-black rounded-full uppercase tracking-widest flex items-center gap-1">
                  <Globe size={10} />
                  {c.region}
                </span>
              </div>
              <div className="absolute bottom-4 left-4">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${c.id.length + i}`} alt="avatar" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
                    +8
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{c.title}</h3>
              <p className="text-slate-500 text-sm line-clamp-2 mb-6 italic leading-relaxed">"{c.description}"</p>
              
              <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-8 border-y border-slate-50 py-4">
                <div className="flex items-center gap-2 text-slate-600">
                  <DollarSign size={16} className="text-emerald-500" />
                  <span className="text-sm font-bold">{c.budget}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar size={16} className="text-indigo-500" />
                  <span className="text-sm font-bold">{c.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <ExternalLink size={16} className="text-blue-500" />
                  <span className="text-sm font-bold">{c.platform}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin size={16} className="text-red-500" />
                  <span className="text-sm font-bold truncate">{c.region} Target</span>
                </div>
              </div>

              <Link 
                to={`/campaign/${c.id}`}
                className="w-full py-3.5 bg-slate-900 text-white font-bold rounded-2xl text-center hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200 hover:shadow-indigo-100 flex items-center justify-center gap-2"
              >
                <span>Discover Opportunity</span>
                <Zap size={16} />
              </Link>
            </div>
          </div>
        ))}

        {filteredCampaigns.length === 0 && (
          <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border border-dashed border-slate-300">
            <Search size={64} className="mx-auto text-slate-200 mb-6" />
            <h3 className="text-2xl font-bold text-slate-900">No matches in {regionFilter}</h3>
            <p className="text-slate-500 max-w-xs mx-auto mt-2">Try switching to 'Everywhere' or changing the category filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InfluencerExplore;
