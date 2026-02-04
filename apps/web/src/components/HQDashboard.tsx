import React from 'react';
import { MapPin, Users, AlertTriangle, ArrowRight } from 'lucide-react';

// Mock Data for HQ
const ALL_SITES = [
  { id: '1', name: 'Site Alpha', location: 'Seoul, Yongsan', workers: 45, alerts: 0, tbmRate: 98 },
  { id: '2', name: 'Site Beta', location: 'Busan, Haeundae', workers: 32, alerts: 2, tbmRate: 75 },
  { id: '3', name: 'Site Gamma', location: 'Incheon, Airport', workers: 128, alerts: 0, tbmRate: 92 },
];

export default function HQDashboard({ onSelectSite }: { onSelectSite: (id: string) => void }) {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-800">HQ Command Center</h2>
        <p className="text-slate-500">Nationwide Construction Site Monitoring</p>
      </div>

      {/* Aggregate Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <StatCard label="Total Sites" value={ALL_SITES.length} icon={<MapPin className="text-blue-500" />} />
        <StatCard label="Active Workers" value={205} icon={<Users className="text-green-500" />} />
        <StatCard label="Critical Alerts" value={2} icon={<AlertTriangle className="text-red-500" />} />
        <StatCard label="Avg. TBM Sign-off" value="88%" icon={<div className="text-orange-500 font-bold">TBM</div>} />
      </div>

      {/* Map Placeholder */}
      <div className="bg-slate-200 rounded-xl h-64 mb-10 flex items-center justify-center border-2 border-dashed border-slate-300">
        <div className="text-slate-400 font-bold text-lg">Interactive Map Visualization (Coming Soon)</div>
      </div>

      {/* Site List */}
      <h3 className="text-xl font-bold mb-4 text-slate-700">Site Status</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ALL_SITES.map(site => (
          <div key={site.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition cursor-pointer group" onClick={() => onSelectSite(site.id)}>
             <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg group-hover:text-orange-600 transition">{site.name}</h4>
                {site.alerts > 0 ? (
                  <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                    {site.alerts} ALERTS
                  </span>
                ) : (
                  <span className="bg-green-100 text-green-600 text-xs font-bold px-2 py-1 rounded-full">
                    G
                  </span>
                )}
             </div>
             <p className="text-sm text-slate-500 mb-4 flex items-center">
               <MapPin size={14} className="mr-1"/> {site.location}
             </p>
             
             <div className="flex justify-between items-end border-t pt-4">
               <div>
                  <div className="text-xs text-slate-400">Workers</div>
                  <div className="font-bold text-xl">{site.workers}</div>
               </div>
               <div className="text-right">
                  <div className="text-xs text-slate-400">TBM Rate</div>
                  <div className={`font-bold text-xl ${site.tbmRate < 90 ? 'text-red-500' : 'text-green-500'}`}>
                    {site.tbmRate}%
                  </div>
               </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
      <div className="p-4 bg-slate-50 rounded-full mr-4">{icon}</div>
      <div>
        <div className="text-sm text-slate-400 font-medium">{label}</div>
        <div className="text-2xl font-black text-slate-800">{value}</div>
      </div>
    </div>
  );
}
