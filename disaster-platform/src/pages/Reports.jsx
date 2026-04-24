import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import { CheckCircle, Package, Database, AlertCircle } from 'lucide-react';

const Reports = () => {
  const [completedTasks, setCompletedTasks] = useState([]);
  const [resources, setResources] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen to tasks
    const unsubTasks = onSnapshot(collection(db, 'tasks'), (snapshot) => {
      const allTasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const completed = allTasks.filter(t => t.status === 'Completed');
      setCompletedTasks(completed);
    });

    // Listen to resources
    const unsubRes = onSnapshot(collection(db, 'resources'), (snapshot) => {
      const resData = {};
      snapshot.docs.forEach(doc => {
        resData[doc.id] = doc.data();
      });
      setResources(resData);
      setLoading(false);
    });

    return () => { unsubTasks(); unsubRes(); };
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue"></div></div>;
  }

  // Calculate Used Resources from Completed Tasks
  let usedFood = 0, usedWater = 0, usedMed = 0, usedShelter = 0;
  completedTasks.forEach(task => {
    usedFood += (task.resources?.food || 0);
    usedWater += (task.resources?.water || 0);
    usedMed += (task.resources?.medicalKit || 0);
    usedShelter += (task.resources?.shelter || 0);
  });

  // Calculate Remaining Available Resources from the Database
  let remainingFood = 0, remainingWater = 0, remainingMed = 0, remainingShelter = 0;
  Object.values(resources).forEach(res => {
    remainingFood += (res.food || 0);
    remainingWater += (res.water || 0);
    remainingMed += (res.medicalKit || 0);
    remainingShelter += (res.shelter || 0);
  });

  const usedCards = [
    { label: 'Total Food Used', value: usedFood, color: 'text-brand-blue', bg: 'bg-blue-50' },
    { label: 'Total Water Used', value: usedWater, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Medical Kits Used', value: usedMed, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'Total Shelter Used', value: usedShelter, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  const remainingCards = [
    { label: 'Remaining Food', value: remainingFood, color: 'text-brand-blue', bg: 'bg-blue-50' },
    { label: 'Remaining Water', value: remainingWater, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Remaining Medical Kits', value: remainingMed, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'Remaining Shelter', value: remainingShelter, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports Dashboard</h1>
          <p className="text-slate-500 text-sm">Automated summary of completed operations and resource tracking.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Total Resources Used */}
        <div className="card p-6 border-t-4 border-t-brand-blue">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-brand-blue" /> Total Resources Used
          </h3>
          <p className="text-xs text-slate-500 mb-4 bg-slate-50 p-2 rounded">
            Tally of all resources successfully distributed via completed tasks.
          </p>
          <div className="grid grid-cols-2 gap-4">
             {usedCards.map((card, i) => (
               <div key={i} className={`p-4 rounded-xl border border-slate-100 ${card.bg}`}>
                 <p className="text-xs font-bold text-slate-600 mb-1">{card.label}</p>
                 <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
               </div>
             ))}
          </div>
        </div>

        {/* Remaining Resources Available */}
        <div className="card p-6 border-t-4 border-t-emerald-500">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-500" /> Remaining Resources Available
          </h3>
          <p className="text-xs text-slate-500 mb-4 bg-slate-50 p-2 rounded">
            Current live inventory across all 4 zones.
          </p>
          <div className="grid grid-cols-2 gap-4">
             {remainingCards.map((card, i) => (
               <div key={i} className={`p-4 rounded-xl border border-slate-100 ${card.bg}`}>
                 <p className="text-xs font-bold text-slate-600 mb-1">{card.label}</p>
                 <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Completed Tasks Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-white flex justify-between items-center">
          <h3 className="font-semibold text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-slate-400" /> Completed Tasks Log
          </h3>
          <span className="text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            {completedTasks.length} Tasks
          </span>
        </div>
        
        {completedTasks.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No completed tasks found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3">Task Title</th>
                  <th className="px-6 py-3">Area</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Resources Used</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {completedTasks.map(task => (
                  <tr key={task.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900">{task.title}</td>
                    <td className="px-6 py-4">{task.area}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded text-xs font-bold bg-emerald-100 text-emerald-700">
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex flex-wrap gap-1.5">
                          {task.resources?.food > 0 && <span className="text-[10px] bg-slate-200 px-1.5 py-0.5 rounded text-slate-700">Food: {task.resources.food}</span>}
                          {task.resources?.water > 0 && <span className="text-[10px] bg-slate-200 px-1.5 py-0.5 rounded text-slate-700">Water: {task.resources.water}</span>}
                          {task.resources?.medicalKit > 0 && <span className="text-[10px] bg-slate-200 px-1.5 py-0.5 rounded text-slate-700">Medical: {task.resources.medicalKit}</span>}
                          {task.resources?.shelter > 0 && <span className="text-[10px] bg-slate-200 px-1.5 py-0.5 rounded text-slate-700">Shelter: {task.resources.shelter}</span>}
                          
                          {(!task.resources?.food && !task.resources?.water && !task.resources?.medicalKit && !task.resources?.shelter) && (
                            <span className="text-xs text-slate-400 italic">None</span>
                          )}
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
