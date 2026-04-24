import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { collection, onSnapshot, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase/config';
import { MapContainer, TileLayer, Circle, Popup, ZoomControl } from 'react-leaflet';
import { AREAS, AREA_COORDINATES } from '../utils/constants';

const VolunteerDashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [selectedArea, setSelectedArea] = useState(null);

  useEffect(() => {
    const unsubTasks = onSnapshot(collection(db, 'tasks'), (snapshot) => {
      const tList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(tList);
    });
    return () => unsubTasks();
  }, []);

  const handleTakeTask = async (taskId) => {
    try {
      await updateDoc(doc(db, 'tasks', taskId), {
        assignedTo: user.uid,
        status: 'In Progress'
      });
    } catch (err) {
      console.error("Failed to take task:", err);
    }
  };

  const handleCompleteTask = async (task) => {
    try {
      // Deduct resources
      const areaId = task.area.toLowerCase().replace(' ', '');
      const resourceRef = doc(db, 'resources', areaId);
      
      const deductions = {};
      if (task.resources.food > 0) deductions['food'] = increment(-task.resources.food);
      if (task.resources.water > 0) deductions['water'] = increment(-task.resources.water);
      if (task.resources.medicalKit > 0) deductions['medicalKit'] = increment(-task.resources.medicalKit);
      if (task.resources.shelter > 0) deductions['shelter'] = increment(-task.resources.shelter);
      
      // Update task status and deduct resources concurrently
      await Promise.all([
        updateDoc(doc(db, 'tasks', task.id), { status: 'Completed' }),
        Object.keys(deductions).length > 0 ? updateDoc(resourceRef, deductions).catch(e => console.error("Error deducting resources:", e)) : Promise.resolve()
      ]);
      
    } catch (err) {
      console.error("Failed to complete task:", err);
    }
  };

  const filteredTasks = selectedArea ? tasks.filter(t => t.area === selectedArea) : tasks;
  
  // Separate tasks into available, my active, and my completed
  const availableTasks = filteredTasks.filter(t => t.status === 'Pending');
  const myActiveTasks = tasks.filter(t => t.assignedTo === user.uid && t.status === 'In Progress');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Volunteer Mission Board</h1>
          <p className="text-slate-500 text-sm">Find tasks in 4 key zones and track your progress.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Missions */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card p-6 bg-brand-blue text-white">
            <h3 className="font-semibold mb-4">My Active Missions</h3>
            {myActiveTasks.length === 0 ? (
              <p className="text-sm text-blue-200">No active missions right now.</p>
            ) : (
              <div className="space-y-4">
                {myActiveTasks.map(task => (
                  <div key={task.id} className="bg-white/10 p-4 rounded-xl border border-white/20">
                     <span className="text-xs font-bold text-blue-200 uppercase tracking-wider">{task.area}</span>
                     <h4 className="font-bold mt-1 text-sm">{task.title}</h4>
                     
                     <div className="mt-3 flex gap-2">
                        <button 
                          onClick={() => handleCompleteTask(task)}
                          className="w-full bg-emerald-500 hover:bg-emerald-600 py-1.5 rounded text-xs font-bold transition-colors"
                        >
                          Mark Completed
                        </button>
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Available Tasks & Map */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card overflow-hidden h-[300px]">
             <MapContainer center={[19.15, 72.85]} zoom={11} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
                {AREAS.map(areaName => {
                   const zone = AREA_COORDINATES[areaName];
                   return (
                     <Circle 
                       key={areaName} 
                       center={zone.center} 
                       radius={zone.radius}
                       pathOptions={{ color: zone.color, fillColor: zone.color, fillOpacity: selectedArea === areaName ? 0.4 : 0.2, weight: 2 }}
                       eventHandlers={{
                         click: () => setSelectedArea(areaName === selectedArea ? null : areaName)
                       }}
                     />
                   )
                })}
              </MapContainer>
          </div>

          <div className="card overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 flex justify-between bg-white">
                <h3 className="font-semibold text-slate-900">
                  {selectedArea ? `Available in ${selectedArea}` : 'All Available Tasks'}
                </h3>
                {selectedArea && (
                  <button onClick={() => setSelectedArea(null)} className="text-xs text-brand-blue hover:underline">Clear filter</button>
                )}
             </div>
             <div className="p-4 bg-slate-50 space-y-3 max-h-[400px] overflow-y-auto">
               {availableTasks.length === 0 ? (
                 <p className="text-sm text-slate-500 text-center py-4">No pending tasks available.</p>
               ) : (
                 availableTasks.map(task => (
                   <div key={task.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                     <div>
                       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{task.area}</span>
                       <h4 className="font-bold text-slate-800 text-sm mt-0.5">{task.title}</h4>
                       <p className="text-xs text-slate-500 mt-1">{task.description}</p>
                       <div className="flex gap-2 flex-wrap mt-2">
                          {task.resources.food > 0 && <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600">Food: {task.resources.food}</span>}
                          {task.resources.water > 0 && <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600">Water: {task.resources.water}</span>}
                          {task.resources.medicalKit > 0 && <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600">Medical: {task.resources.medicalKit}</span>}
                          {task.resources.shelter > 0 && <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600">Shelter: {task.resources.shelter}</span>}
                       </div>
                     </div>
                     <button 
                       onClick={() => handleTakeTask(task.id)}
                       className="shrink-0 px-4 py-2 bg-brand-orange hover:bg-orange-600 text-white text-xs font-bold rounded-lg transition-colors"
                     >
                       Take Task
                     </button>
                   </div>
                 ))
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
