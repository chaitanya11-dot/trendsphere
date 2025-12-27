
import React from 'react';
import { Link } from 'react-router-dom';
import { Campaign } from '../types';
// Add Megaphone to the list of imports from lucide-react to fix the error on line 103
import { Plus, Users, Target, BarChart3, Clock, ChevronRight, Megaphone } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: 'Mon', impressions: 4000, reach: 2400 },
  { name: 'Tue', impressions: 3000, reach: 1398 },
  { name: 'Wed', impressions: 2000, reach: 9800 },
  { name: 'Thu', impressions: 2780, reach: 3908 },
  { name: 'Fri', impressions: 1890, reach: 4800 },
  { name: 'Sat', impressions: 2390, reach: 3800 },
  { name: 'Sun', impressions: 3490, reach: 4300 },
];

const PODashboard: React.FC<{ campaigns: Campaign[] }> = ({ campaigns }) => {
  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Campaigns', value: campaigns.length, icon: Target, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Total Reach', value: '1.2M', icon: Users, color: 'text-violet-600', bg: 'bg-violet-50' },
          { label: 'Avg. Engagement', value: '4.8%', icon: BarChart3, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Days Remaining', value: '12', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-lg font-bold">Campaign Performance</h3>
            <p className="text-sm text-slate-500 italic">Tracking weekly engagement & reach</p>
          </div>
          <select className="bg-slate-50 border-none rounded-lg text-sm font-medium px-4 py-2 outline-none">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockData}>
              <defs>
                <linearGradient id="colorImp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
              />
              <Area type="monotone" dataKey="impressions" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorImp)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Campaigns List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold">Your Campaigns</h3>
          <Link to="/create" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors">
            <Plus size={16} />
            <span>New Campaign</span>
          </Link>
        </div>
        
        {campaigns.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="text-slate-300" size={32} />
            </div>
            <h4 className="text-lg font-semibold text-slate-900">No campaigns yet</h4>
            <p className="text-slate-500 mb-6">Start your first marketing push today.</p>
            <Link to="/create" className="text-indigo-600 font-bold hover:underline">Create a Campaign</Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {campaigns.map((c) => (
              <Link 
                key={c.id} 
                to={`/campaign/${c.id}`}
                className="flex items-center gap-4 p-6 hover:bg-slate-50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                  <Megaphone size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-900 truncate">{c.title}</h4>
                  <p className="text-sm text-slate-500 truncate">{c.category} • {c.budget}</p>
                </div>
                <div className="hidden sm:block">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    c.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {c.status}
                  </span>
                </div>
                <ChevronRight className="text-slate-300" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PODashboard;
