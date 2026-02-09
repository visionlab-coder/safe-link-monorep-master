import { useEffect, useState } from 'react';
import { CloudRain, CheckCircle, XCircle, Users, MessageSquare } from '../icons';
import { supabase } from '../lib/supabase';

export default function SiteDashboard({ siteId, onBack }: { siteId: string, onBack: () => void }) {
  const [workers, setWorkers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Stats derived from State
  const tbmSignedCount = workers.filter(w => w.signed).length;
  const tbmTotal = workers.length;
  const tbmPercentage = tbmTotal === 0 ? 0 : Math.round((tbmSignedCount / tbmTotal) * 100);

  useEffect(() => {
    fetchSiteData();

    // Realtime subscription for signatures
    const subscription = supabase
      .channel('public:tbm_signatures')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'tbm_signatures' }, (payload: any) => {
         // Optimistic update or refetch
         console.log("New Signature at Site!", payload);
         fetchSiteData();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [siteId]);

  const fetchSiteData = async () => {
    try {
        setLoading(true);
        // 1. Fetch all profiles (Mocking site filtering by just getting all for MVP)
        const { data: profiles, error: profileError } = await supabase
            .from('profiles')
            .select('*');
        
        if (profileError) throw profileError;

        // 2. Fetch today's signatures
        const today = new Date();
        today.setHours(0,0,0,0);
        
        const { data: signatures, error: sigError } = await supabase
            .from('tbm_signatures')
            .select('user_id')
            .gte('signed_at', today.toISOString());

        if (sigError) throw sigError;

        // 3. Merge data to create view model
        const signatureMap = new Set(signatures?.map((s: any) => s.user_id));
        
        const workerList = profiles?.map((p: any) => ({
            id: p.id,
            name: p.full_name || 'Unknown Worker',
            lang: p.preferred_lang || 'en',
            status: 'Active', // Mock status
            signed: signatureMap.has(p.id)
        })) || [];

        setWorkers(workerList);

    } catch (error) {
        console.error("Error fetching site data", error);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <button onClick={onBack} className="mb-6 text-slate-400 hover:text-slate-600 font-medium">
        ← Back to HQ View
      </button>

      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900">Site Control: Gwanghwamun</h1>
          <p className="text-slate-500 mt-2">Dynamic Control Dashboard</p>
        </div>
        
        {/* Weather Widget */}
        <div className="flex items-center bg-blue-50 px-6 py-3 rounded-2xl text-blue-800">
           <CloudRain className="mr-3" />
           <div>
             <div className="font-bold text-xl">24°C</div>
             <div className="text-xs opacity-70">Cloudy</div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* TBM Status Widget */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
          <h3 className="text-lg font-bold mb-6 flex items-center">
            <CheckCircle className="mr-2 text-orange-500" size={20} />
            TBM Sign-off Status
          </h3>
          
          <div className="flex justify-center mb-6">
            <div className="relative w-40 h-40 rounded-full border-8 border-slate-100 flex items-center justify-center">
              {/* Circular Progress Hack */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                 <circle cx="80" cy="80" r="70" stroke="#f1f5f9" strokeWidth="12" fill="none" />
                 <circle 
                    cx="80" cy="80" r="70" 
                    stroke="#f97316" strokeWidth="12" fill="none"
                    strokeDasharray={440}
                    strokeDashoffset={440 - (440 * tbmPercentage) / 100}
                    strokeLinecap="round"
                 />
              </svg>
              <div className="text-center">
                <div className="text-3xl font-black text-slate-800">{tbmPercentage}%</div>
                <div className="text-xs text-slate-400">COMPLETED</div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between text-sm px-4">
             <div className="text-green-600 font-bold">{tbmSignedCount} Signed</div>
             <div className="text-red-500 font-bold">{tbmTotal - tbmSignedCount} Missing</div>
          </div>
        </div>

        {/* Worker List Widget */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
           <div className="flex justify-between items-center mb-6">
             <h3 className="text-lg font-bold flex items-center">
                <Users className="mr-2 text-blue-500" size={20} />
                Worker Live Feed
             </h3>
             <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-xs animate-pulse">
               LIVE CONNECTED
             </span>
           </div>

           <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
             <table className="w-full">
               <thead className="sticky top-0 bg-white">
                 <tr className="text-left text-xs uppercase text-slate-400 border-b border-slate-100">
                   <th className="pb-3 pl-2">Name</th>
                   <th className="pb-3">Lang</th>
                   <th className="pb-3">TBM</th>
                   <th className="pb-3">Status</th>
                   <th className="pb-3 text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="text-sm">
                 {loading ? (
                    <tr><td colSpan={5} className="text-center py-10 text-slate-400">Loading live data...</td></tr>
                 ) : (
                    workers.map(worker => (
                        <tr key={worker.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                        <td className="py-3 pl-2 font-bold text-slate-700">{worker.name}</td>
                        <td className="py-3 uppercase text-xs text-slate-400">{worker.lang}</td>
                        <td className="py-3">
                            {worker.signed ? (
                            <span className="flex items-center text-green-500 font-bold text-xs"><CheckCircle size={12} className="mr-1"/> Signed</span>
                            ) : (
                            <span className="flex items-center text-red-500 font-bold text-xs"><XCircle size={12} className="mr-1"/> Pending</span>
                            )}
                        </td>
                        <td className="py-3">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${worker.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                            {worker.status}
                            </span>
                        </td>
                        <td className="py-3 text-right">
                            <button className="text-blue-500 hover:bg-blue-50 p-2 rounded transition">
                            <MessageSquare size={16} />
                            </button>
                        </td>
                        </tr>
                    ))
                 )}
               </tbody>
             </table>
           </div>
        </div>

      </div>
    </div>
  );
}
