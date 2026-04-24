import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 p-3 rounded-lg shadow-float text-sm font-medium">
        <p className="text-slate-900 mb-2 border-b border-slate-100 pb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="flex items-center gap-2">
             <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
             {entry.name}: {entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Analytics = () => {
  const resourceData = [
    { name: 'Food', distributed: 4000, required: 5000 },
    { name: 'Water', distributed: 3000, required: 6000 },
    { name: 'Medical', distributed: 2000, required: 2500 },
    { name: 'Shelter', distributed: 1500, required: 3000 },
    { name: 'Blankets', distributed: 2780, required: 3908 },
  ];

  const pieData = [
    { name: 'Completed', value: 400 },
    { name: 'In Progress', value: 300 },
    { name: 'Pending', value: 300 },
  ];
  
  const COLORS = ['#10B981', '#3B82F6', '#F59E0B'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Analytics</h1>
          <p className="text-slate-500 text-sm mt-1">Comprehensive overview of resource allocation and progress.</p>
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="card p-6">
          <h3 className="font-semibold text-slate-900 mb-1 tracking-tight">Resource Allocation</h3>
          <p className="text-sm text-slate-500 mb-8">Distributed vs Required units across all zones.</p>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart data={resourceData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dx={-10} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{fill: '#F1F5F9', opacity: 0.5}} />
                <Bar dataKey="distributed" fill="#1E3A8A" radius={[4, 4, 0, 0]} name="Distributed" maxBarSize={40} />
                <Bar dataKey="required" fill="#CBD5E1" radius={[4, 4, 0, 0]} name="Required" maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="card p-6 flex flex-col">
          <h3 className="font-semibold text-slate-900 mb-1 tracking-tight">Task Status</h3>
          <p className="text-sm text-slate-500 mb-8">Current state of all active relief operations.</p>
          
          <div className="flex-1 min-h-[300px] w-full flex items-center justify-center relative">
             <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={90}
                  outerRadius={130}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-4xl font-black text-slate-900 tracking-tighter">1,000</span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">Tasks</span>
            </div>
          </div>
          
          <div className="flex justify-center gap-8 mt-4 pt-4 border-t border-slate-100">
            {pieData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: COLORS[index]}}></div>
                    <span className="text-sm text-slate-700 font-medium">{entry.name}</span>
                </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
