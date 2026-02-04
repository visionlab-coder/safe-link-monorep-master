import React from 'react';
import { Sun, CloudRain, CheckCircle, XCircle, Users, MessageSquare } from 'lucide-react';

// Mock Data for a specific site
const SITE_DATA = {
  id: '2',
  name: 'Site Beta',
  temp: 24,
  weather: 'Cloudy',
  workers: [
    { id: 1, name: 'Kim Worker', status: 'Active', tbm: true, lang: 'ko' },
    { id: 2, name: 'Nguyen Van A', status: 'Active', tbm: true, lang: 'vi' },
    { id: 3, name: 'Somchai', status: 'Go Home', tbm: false, lang: 'th' },
    { id: 4, name: 'Ivan', status: 'Active', tbm: false, lang: 'ru' },
  ]
};

export default function SiteDashboard({ siteId, onBack }: { siteId: string, onBack: () => void }) {
  const tbmSignedCount = SITE_DATA.workers.filter(w => w.tbm).length;
  const tbmTotal = SITE_DATA.workers.length;
  const tbmPercentage = Math.round((tbmSignedCount / tbmTotal) * 100);

  return (
    <div className="p-8">
      <button onClick={onBack} className="mb-6 text-slate-400 hover:text-slate-600 font-medium">
        ← Back to HQ View
      </button>

      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900">{SITE_DATA.name}</h1>
          <p className="text-slate-500 mt-2">Dynamic Control Dashboard</p>
        </div>
        
        {/* Weather Widget */}
        <div className="flex items-center bg-blue-50 px-6 py-3 rounded-2xl text-blue-800">
           <CloudRain className="mr-3" />
           <div>
             <div className="font-bold text-xl">{SITE_DATA.temp}°C</div>
             <div className="text-xs opacity-70">{SITE_DATA.weather}</div>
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
              <div 
                className="absolute inset-0 rounded-full border-8 border-orange-500"
                style={{ clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%)` }} // Hack for semi-circle visual, in real code use SVG
              /> 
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
             <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-xs">
               LIVE CONNECTED
             </span>
           </div>

           <div className="overflow-x-auto">
             <table className="w-full">
               <thead>
                 <tr className="text-left text-xs uppercase text-slate-400 border-b border-slate-100">
                   <th className="pb-3 pl-2">Name</th>
                   <th className="pb-3">Lang</th>
                   <th className="pb-3">TBM</th>
                   <th className="pb-3">Status</th>
                   <th className="pb-3 text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="text-sm">
                 {SITE_DATA.workers.map(worker => (
                   <tr key={worker.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                     <td className="py-3 pl-2 font-bold text-slate-700">{worker.name}</td>
                     <td className="py-3 uppercase text-xs text-slate-400">{worker.lang}</td>
                     <td className="py-3">
                       {worker.tbm ? (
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
                 ))}
               </tbody>
             </table>
           </div>
        </div>

      </div>
    </div>
  );
}
