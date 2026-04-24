import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, Circle } from 'react-leaflet';
import { AlertTriangle, Package, MapPin, X, Plus, Activity } from 'lucide-react';
import { collection, onSnapshot, doc, setDoc, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { AREAS, RESOURCES, AREA_COORDINATES } from '../utils/constants';
import 'leaflet/dist/leaflet.css';

import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

const Dashboard = () => {
  const { role } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [resources, setResources] = useState({});
  const [selectedArea, setSelectedArea] = useState(null);
  
  // Modals
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  
  // Form States
  const [taskForm, setTaskForm] = useState({
    area: 'Andheri', title: '', description: '',
    food: 0, water: 0, medicalKit: 0, shelter: 0
  });
  
  const [resourceForm, setResourceForm] = useState({
    area: 'Andheri', food: 0, water: 0, medicalKit: 0, shelter: 0
  });

  useEffect(() => {
    // Listen to Tasks
    const unsubTasks = onSnapshot(collection(db, 'tasks'), (snapshot) => {
      const tList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(tList);
    });

    // Listen to Resources
    const unsubRes = onSnapshot(collection(db, 'resources'), (snapshot) => {
      const resData = {};
      snapshot.docs.forEach(doc => {
        resData[doc.id] = doc.data(); // doc.id will be 'andheri', 'borivali', etc.
      });
      setResources(resData);
    });

    return () => { unsubTasks(); unsubRes(); };
  }, []);

  const handleCreateTask = async () => {
    if(!taskForm.title || !taskForm.description) return;
    
    const newTask = {
      area: taskForm.area,
      title: taskForm.title,
      description: taskForm.description,
      resources: {
        food: parseInt(taskForm.food) || 0,
        water: parseInt(taskForm.water) || 0,
        medicalKit: parseInt(taskForm.medicalKit) || 0,
        shelter: parseInt(taskForm.shelter) || 0
      },
      status: 'Pending',
      assignedTo: null,
      createdByRole: role
    };

    try {
      await addDoc(collection(db, 'tasks'), newTask);
      setIsTaskModalOpen(false);
      setTaskForm({ area: 'Andheri', title: '', description: '', food: 0, water: 0, medicalKit: 0, shelter: 0 });
    } catch(e) {
      console.error(e);
    }
  };

  const handleUpdateResources = async () => {
    const areaId = resourceForm.area.toLowerCase().replace(' ', '');
    const currentRes = resources[areaId] || { food: 0, water: 0, medicalKit: 0, shelter: 0 };
    
    const updatedRes = {
      food: (currentRes.food || 0) + (parseInt(resourceForm.food) || 0),
      water: (currentRes.water || 0) + (parseInt(resourceForm.water) || 0),
      medicalKit: (currentRes.medicalKit || 0) + (parseInt(resourceForm.medicalKit) || 0),
      shelter: (currentRes.shelter || 0) + (parseInt(resourceForm.shelter) || 0)
    };

    try {
      await setDoc(doc(db, 'resources', areaId), updatedRes, { merge: true });
      setIsResourceModalOpen(false);
      setResourceForm({ area: 'Andheri', food: 0, water: 0, medicalKit: 0, shelter: 0 });
    } catch(e) {
      console.error(e);
    }
  };

  const renderAreaPopup = (areaName) => {
    const areaId = areaName.toLowerCase().replace(' ', '');
    const res = resources[areaId] || { food: 0, water: 0, medicalKit: 0, shelter: 0 };
    const areaTasks = tasks.filter(t => t.area === areaName);

    return (
      <div className="p-2 min-w-[200px]">
        <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2 mb-2">{areaName}</h4>
        
        <div className="mb-3">
          <strong className="text-xs text-slate-500 uppercase">Available Resources</strong>
          <div className="grid grid-cols-2 gap-2 mt-1">
            {RESOURCES.map(r => {
               const key = r === 'Medical Kit' ? 'medicalKit' : r.toLowerCase();
               return (
                 <div key={r} className="text-xs bg-slate-50 p-1 rounded font-medium flex justify-between">
                   <span>{r}:</span> <span className="text-brand-blue font-bold">{res[key] || 0}</span>
                 </div>
               )
            })}
          </div>
        </div>

        <div>
           <strong className="text-xs text-slate-500 uppercase">Tasks ({areaTasks.length})</strong>
           {areaTasks.length > 0 ? (
             <ul className="mt-1 space-y-1 max-h-32 overflow-y-auto">
               {areaTasks.map(t => (
                 <li key={t.id} className="text-xs flex justify-between bg-white border border-slate-100 p-1 rounded">
                   <span className="truncate w-24">{t.title}</span>
                   <span className={`px-1 rounded ${t.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : t.status === 'In Progress' ? 'bg-blue-100 text-brand-blue' : 'bg-orange-100 text-brand-orange'}`}>{t.status}</span>
                 </li>
               ))}
             </ul>
           ) : <p className="text-xs text-slate-400 mt-1">No active tasks.</p>}
        </div>
      </div>
    );
  };

  const filteredTasks = selectedArea ? tasks.filter(t => t.area === selectedArea) : tasks;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Command Center</h1>
          <p className="text-slate-500 text-sm mt-1">Manage tasks and resources across the 4 key zones.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setIsResourceModalOpen(true)} className="btn-secondary flex items-center gap-2">
            <Package className="w-4 h-4" /> Add Resources
          </button>
          <button onClick={() => setIsTaskModalOpen(true)} className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create Task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="card lg:col-span-2 overflow-hidden flex flex-col h-[600px]">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-blue"/> Interactive Zone Map</h3>
          </div>
          <div className="flex-1 w-full relative z-0">
             <MapContainer center={[19.15, 72.85]} zoom={11} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
                {AREAS.map(areaName => {
                   const zone = AREA_COORDINATES[areaName];
                   return (
                     <Circle 
                       key={areaName} 
                       center={zone.center} 
                       radius={zone.radius}
                       pathOptions={{ color: zone.color, fillColor: zone.color, fillOpacity: 0.2, weight: 2 }}
                       eventHandlers={{
                         click: () => setSelectedArea(areaName === selectedArea ? null : areaName)
                       }}
                     >
                       <Popup className="rounded-xl">{renderAreaPopup(areaName)}</Popup>
                     </Circle>
                   )
                })}
              </MapContainer>
          </div>
        </div>

        {/* Task List */}
        <div className="card flex flex-col h-[600px] overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-white">
            <h3 className="font-semibold text-slate-900">
              {selectedArea ? `${selectedArea} Tasks` : 'All Tasks'}
            </h3>
            {selectedArea && (
              <button onClick={() => setSelectedArea(null)} className="text-xs text-brand-blue hover:underline mt-1">Clear filter</button>
            )}
          </div>
          <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-3">
             {filteredTasks.length === 0 ? (
               <p className="text-sm text-slate-500 text-center py-4">No tasks found.</p>
             ) : (
               filteredTasks.map(task => (
                 <div key={task.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                   <div className="flex justify-between items-start mb-2">
                     <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{task.area}</span>
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                        task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 
                        task.status === 'In Progress' ? 'bg-blue-100 text-brand-blue' : 'bg-orange-100 text-brand-orange'
                     }`}>{task.status}</span>
                   </div>
                   <h4 className="font-bold text-slate-800 text-sm">{task.title}</h4>
                   <p className="text-xs text-slate-500 mt-1 line-clamp-2">{task.description}</p>
                   
                   <div className="mt-3 pt-3 border-t border-slate-50">
                     <p className="text-[10px] text-slate-400 font-semibold uppercase mb-1">Required Resources</p>
                     <div className="flex gap-2 flex-wrap">
                        {task.resources.food > 0 && <span className="text-[11px] bg-slate-100 px-2 rounded">Food: {task.resources.food}</span>}
                        {task.resources.water > 0 && <span className="text-[11px] bg-slate-100 px-2 rounded">Water: {task.resources.water}</span>}
                        {task.resources.medicalKit > 0 && <span className="text-[11px] bg-slate-100 px-2 rounded">Medical: {task.resources.medicalKit}</span>}
                        {task.resources.shelter > 0 && <span className="text-[11px] bg-slate-100 px-2 rounded">Shelter: {task.resources.shelter}</span>}
                     </div>
                   </div>
                 </div>
               ))
             )}
          </div>
        </div>
      </div>

      {/* Create Task Modal */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
           <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between">
                 <h3 className="font-bold">Create New Task</h3>
                 <button onClick={() => setIsTaskModalOpen(false)}><X className="w-5 h-5"/></button>
              </div>
              <div className="p-6 space-y-4">
                 <div>
                   <label className="block text-xs font-medium text-slate-700 mb-1">Area</label>
                   <select className="input-field py-2" value={taskForm.area} onChange={e => setTaskForm({...taskForm, area: e.target.value})}>
                     {AREAS.map(a => <option key={a}>{a}</option>)}
                   </select>
                 </div>
                 <div>
                   <label className="block text-xs font-medium text-slate-700 mb-1">Title</label>
                   <input type="text" className="input-field py-2" value={taskForm.title} onChange={e => setTaskForm({...taskForm, title: e.target.value})} />
                 </div>
                 <div>
                   <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
                   <textarea className="input-field py-2 resize-none" rows="2" value={taskForm.description} onChange={e => setTaskForm({...taskForm, description: e.target.value})}></textarea>
                 </div>
                 
                 <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                   <p className="text-xs font-bold text-slate-700 mb-2">Required Resources</p>
                   <div className="grid grid-cols-2 gap-3">
                     {RESOURCES.map(r => {
                        const key = r === 'Medical Kit' ? 'medicalKit' : r.toLowerCase();
                        return (
                          <div key={r}>
                            <label className="block text-[10px] text-slate-500">{r}</label>
                            <input type="number" min="0" className="input-field py-1" value={taskForm[key]} onChange={e => setTaskForm({...taskForm, [key]: e.target.value})} />
                          </div>
                        )
                     })}
                   </div>
                 </div>
              </div>
              <div className="px-6 py-4 border-t flex justify-end gap-2 bg-slate-50">
                 <button className="btn-secondary" onClick={() => setIsTaskModalOpen(false)}>Cancel</button>
                 <button className="btn-primary" onClick={handleCreateTask}>Create Task</button>
              </div>
           </div>
        </div>
      )}

      {/* Add Resources Modal */}
      {isResourceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
           <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between">
                 <h3 className="font-bold text-brand-blue flex items-center gap-2"><Package className="w-4 h-4"/> Add Resources</h3>
                 <button onClick={() => setIsResourceModalOpen(false)}><X className="w-5 h-5"/></button>
              </div>
              <div className="p-6 space-y-4">
                 <div>
                   <label className="block text-xs font-medium text-slate-700 mb-1">Area</label>
                   <select className="input-field py-2" value={resourceForm.area} onChange={e => setResourceForm({...resourceForm, area: e.target.value})}>
                     {AREAS.map(a => <option key={a}>{a}</option>)}
                   </select>
                 </div>
                 
                 <div className="space-y-3 mt-4">
                     {RESOURCES.map(r => {
                        const key = r === 'Medical Kit' ? 'medicalKit' : r.toLowerCase();
                        return (
                          <div key={r} className="flex justify-between items-center">
                            <label className="text-sm text-slate-700">{r}</label>
                            <input type="number" min="0" className="input-field py-1 w-24 text-right" value={resourceForm[key]} onChange={e => setResourceForm({...resourceForm, [key]: e.target.value})} />
                          </div>
                        )
                     })}
                 </div>
              </div>
              <div className="px-6 py-4 border-t flex justify-end gap-2 bg-slate-50">
                 <button className="btn-secondary" onClick={() => setIsResourceModalOpen(false)}>Cancel</button>
                 <button className="btn-primary bg-emerald-600 hover:bg-emerald-700" onClick={handleUpdateResources}>Update Inventory</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
