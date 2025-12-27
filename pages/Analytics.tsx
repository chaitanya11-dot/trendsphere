
import React from 'react';
import { Campaign, Region } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Globe, TrendingUp, Users, Target, Activity } from 'lucide-react';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f97316', '#10b981', '#06b6d4'];

const Analytics: React.FC<{ campaigns: Campaign[] }> = ({ campaigns }) => {
  // Aggregate data for visualization
  const regionData = campaigns.reduce((acc, c) => {
    const existing = acc.find(item => item.name === c.region);
    if (existing) {
      existing.value += 1;
      existing.reach += c.metrics?.reach || 0;
    } else {
      acc.push({ name: c.region, value: 1, reach: c.metrics?.reach || 0 });
    }
    return acc;
  }, [] as { name: string, value: number, reach: number }[]);

  const categoryPerformance = campaigns.reduce((acc, c) => {
    const existing = acc.find(item => item.category === c.category);
    if (existing) {
      existing.engagement += (c.metrics?.engagement || 0);
      existing.count += 1;
    } else {
      acc.push({ category: c.category, engagement: c.metrics?.engagement || 0, count: 1 });
    }
    return acc;
  }, [] as { category: string, engagement: number, count: number }[]).map(item => ({
    ...item,
    avgEngagement: (item.engagement / item.count).toFixed(2)
  }));

  const totalReach = campaigns.reduce((sum, c) => sum + (c.metrics?.reach || 0), 0);
  const totalImpressions = campaigns.reduce((sum, c) => sum + (c.metrics?.impressions || 0), 0);
  const totalEngagement = campaigns.reduce((sum, c) => sum + (c.metrics?.engagement || 0), 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Global Performance Insights</h2>
          <p className="text-slate-500">Real-time awareness metrics across {campaigns.length} campaigns worldwide.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200">
          <Globe size={20} className="text-indigo-600" />
          <span className="text-sm font-bold text-slate-700">All Regions Selected</span>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
          <Activity className="absolute -right-4 -bottom-4 text-white/10" size={120} />
          <p className="text-indigo-100 font-medium mb-1">Total Global Reach</p>
          <h3 className="text-4xl font-black">{totalReach.toLocaleString()}</h3>
          <div className="mt-4 flex items-center gap-2 text-indigo-100 text-sm">
            <TrendingUp size={16} />
            <span>+14.2% from last month</span>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 font-medium mb-1">Avg. Engagement Rate</p>
          <h3 className="text-4xl font-black text-slate-900">
            {campaigns.length > 0 ? (totalEngagement / campaigns.length).toFixed(2) : 0}%
          </h3>
          <div className="mt-4 flex items-center gap-2 text-emerald-600 text-sm font-bold">
            <Users size={16} />
            <span>Active in {regionData.length} markets</span>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 font-medium mb-1">Total Impressions</p>
          <h3 className="text-4xl font-black text-slate-900">{totalImpressions.toLocaleString()}</h3>
          <div className="mt-4 flex items-center gap-2 text-indigo-600 text-sm font-bold">
            <Target size={16} />
            <span>{campaigns.filter(c => c.status === 'active').length} active pushes</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Regional Distribution Pie */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Market Share by Region</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={regionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {regionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Engagement Bar */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Engagement by Category</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryPerformance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="avgEngagement" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Regional Detail Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold">Regional Reach Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Region</th>
                <th className="px-8 py-4">Campaigns</th>
                <th className="px-8 py-4">Total Reach</th>
                <th className="px-8 py-4">Market Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {regionData.map((region, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5 font-bold text-slate-900">{region.name}</td>
                  <td className="px-8 py-5 text-slate-600">{region.value}</td>
                  <td className="px-8 py-5 text-slate-600">{region.reach.toLocaleString()}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden max-w-[100px]">
                        <div className="bg-indigo-500 h-full" style={{ width: `${Math.min(100, (region.reach / totalReach) * 300)}%` }}></div>
                      </div>
                      <span className="text-xs font-medium text-slate-500">Growing</span>
                    </div>
                  </td>
                </tr>
              ))}
              {regionData.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-10 text-center text-slate-400 italic">No data available for selected regions.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
