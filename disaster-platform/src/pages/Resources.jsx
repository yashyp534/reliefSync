import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Package, Activity } from 'lucide-react';
import { AREAS } from '../utils/constants';

const COLORS = ['#3B82F6', '#10B981', '#EF4444', '#F59E0B'];

const Resources = () => {
  const [resources, setResources] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'resources'), (snapshot) => {
      const data = {};
      snapshot.docs.forEach(doc => {
        data[doc.id] = doc.data();
      });
      setResources(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue"></div></div>;
  }

  // Transform data for charts
  const barChartData = AREAS.map(area => {
    const areaId = area.toLowerCase().replace(' ', '');
    const res = resources[areaId] || { food: 0, water: 0, medicalKit: 0, shelter: 0 };
    return {
      name: area,
      Food: res.food || 0,
      Water: res.water || 0,
      'Medical Kit': res.medicalKit || 0,
      Shelter: res.shelter || 0
    };
  });

  // Calculate totals for Pie Chart
  let totalFood = 0, totalWater = 0, totalMed = 0, totalShelter = 0;
  barChartData.forEach(d => {
    totalFood += d.Food;
    totalWater += d.Water;
    totalMed += d['Medical Kit'];
    totalShelter += d.Shelter;
  });

  const pieChartData = [
    { name: 'Food', value: totalFood },
    { name: 'Water', value: totalWater },
    { name: 'Medical Kit', value: totalMed },
    { name: 'Shelter', value: totalShelter }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Resources Dashboard</h1>
          <p className="text-slate-500 text-sm">Real-time tracking of available supplies across all zones.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Distribution per Area */}
        <div className="card p-6">
           <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
             <Activity className="w-5 h-5 text-brand-blue" /> Resource Distribution by Area
           </h3>
           <div className="h-[350px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                 <Tooltip cursor={{fill: '#F8FAFC'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                 <Legend wrapperStyle={{paddingTop: '20px'}} />
                 <Bar dataKey="Food" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                 <Bar dataKey="Water" fill="#10B981" radius={[4, 4, 0, 0]} />
                 <Bar dataKey="Medical Kit" fill="#EF4444" radius={[4, 4, 0, 0]} />
                 <Bar dataKey="Shelter" fill="#F59E0B" radius={[4, 4, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Pie Chart - Overall Proportion */}
        <div className="card p-6">
           <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
             <Package className="w-5 h-5 text-brand-blue" /> Overall Resource Proportion
           </h3>
           <div className="h-[350px] w-full flex justify-center items-center">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={pieChartData}
                   cx="50%"
                   cy="50%"
                   innerRadius={80}
                   outerRadius={120}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {pieChartData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                 <Legend wrapperStyle={{paddingTop: '20px'}} />
               </PieChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Raw Data Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-white">
          <h3 className="font-semibold text-slate-900">Current Stock Levels</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">Area</th>
                <th className="px-6 py-3">Food</th>
                <th className="px-6 py-3">Water</th>
                <th className="px-6 py-3">Medical Kit</th>
                <th className="px-6 py-3">Shelter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {barChartData.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{row.name}</td>
                  <td className="px-6 py-4 text-brand-blue font-semibold">{row.Food}</td>
                  <td className="px-6 py-4 text-emerald-600 font-semibold">{row.Water}</td>
                  <td className="px-6 py-4 text-red-500 font-semibold">{row['Medical Kit']}</td>
                  <td className="px-6 py-4 text-amber-500 font-semibold">{row.Shelter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Resources;
