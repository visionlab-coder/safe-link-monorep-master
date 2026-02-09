import { useEffect, useState } from 'react';
import { MapPin, Users } from '../icons';
import { supabase } from '../lib/supabase';

export default function HQDashboard({ onSelectSite }: { onSelectSite: (id: string) => void }) {
  const [stats, setStats] = useState({
    totalWorkers: 0,
    signedCount: 0,
    tbmRate: 0,
  });

  useEffect(() => {
    fetchStats();
    
    // Subscribe to realtime changes on tbm_signatures
    const subscription = supabase
      .channel('public:tbm_signatures')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'tbm_signatures' }, (payload: any) => {
        console.log("New signature received!", payload);
        fetchStats(); // Refresh stats on new signature
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  const fetchStats = async () => {
    try {
        // 1. Get total profiles (workers)
        // In a real app, you might filter by role='worker' or active status
        const { count: workerCount, error: workerError } = await supabase
            .from('profiles')
            .select('*', { count: 'exact', head: true });
        
        if (workerError) throw workerError;

        // 2. Get total signatures today
        // For accurate daily stats, we should filter by created_at > today's start
        const today = new Date();
        today.setHours(0,0,0,0);
        
        const { count: signCount, error: signError } = await supabase
            .from('tbm_signatures')
            .select('*', { count: 'exact', head: true })
            .gte('signed_at', today.toISOString());

        if (signError) throw signError;

        // Calculate Rate
        const total = workerCount || 0; 
        const signed = signCount || 0;
        // Avoid division by zero
        const rate = total === 0 ? 0 : Math.round((signed / total) * 100);

        setStats({
            totalWorkers: total,
            signedCount: signed,
            tbmRate: rate > 100 ? 100 : rate,
        });
    } catch (error) {
        console.error("Error fetching HQ stats:", error);
    }
  };

  // Derived mock sites based on real aggregated data for demo effect
  // In a real implementation, you would join 'sites' table with signature counts
  const REAL_SITE_DATA = [
    { id: '1', name: 'Gwanghwamun Site A', location: 'Seoul, Jongno', workers: Math.floor(stats.totalWorkers * 0.6), alerts: 0, tbmRate: stats.tbmRate },
    { id: '2', name: 'Pangyo Tech Valley', location: 'Gyeonggi, Seongnam', workers: Math.ceil(stats.totalWorkers * 0.4), alerts: 2, tbmRate: Math.max(0, stats.tbmRate - 10) }, 
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-800">HQ Command Center</h2>
        <p className="text-slate-500">Real-time Safety Monitoring</p>
      </div>

      {/* Aggregate Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <StatCard label="Total Sites" value={2} icon={<MapPin className="text-blue-500" />} />
        <StatCard label="Registered Workers" value={stats.totalWorkers} icon={<Users className="text-green-500" />} />
        <StatCard label="Today's Signatures" value={stats.signedCount} icon={<div className="text-orange-500 font-bold text-2xl">🖊️</div>} />
        <StatCard label="Live Compliance" value={`${stats.tbmRate}%`} icon={<div className="text-green-600 font-bold text-xl">AVG</div>} />
      </div>

      {/* Map Placeholder */}
      <div className="bg-slate-200 rounded-xl h-64 mb-10 flex items-center justify-center border-2 border-dashed border-slate-300 relative overflow-hidden group">
         <div className="absolute inset-0 bg-blue-500/10 animate-pulse"></div>
         <div className="z-10 text-slate-500 font-bold text-lg flex items-center">
            <span className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-ping"></span>
            Connecting to Live CCTV Feeds...
         </div>
      </div>

      {/* Site List */}
      <h3 className="text-xl font-bold mb-4 text-slate-700">Live Site Status</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {REAL_SITE_DATA.map(site => (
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
