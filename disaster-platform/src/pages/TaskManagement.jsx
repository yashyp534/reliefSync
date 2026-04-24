import { useState } from 'react';
import { Plus, Search, Filter, MoreHorizontal, CheckCircle2, Clock, AlertCircle, ArrowUpDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const TaskManagement = () => {
  const { role, user } = useAuth();
  const [tasks] = useState([
    { id: 'TSK-001', title: 'Food Distribution - North Zone', assignee: 'Care India', status: 'In Progress', priority: 'High', date: 'Oct 24, 2026' },
    { id: 'TSK-002', title: 'Medical Camp Setup', assignee: 'Red Cross', status: 'Pending', priority: 'Critical', date: 'Oct 24, 2026' },
    { id: 'TSK-003', title: 'Debris Clearance', assignee: 'NDRF', status: 'Completed', priority: 'Medium', date: 'Oct 23, 2026' },
    { id: 'TSK-004', title: 'Water Supply Restoration', assignee: 'Gov Dept', status: 'In Progress', priority: 'High', date: 'Oct 25, 2026' },
    { id: 'TSK-005', title: 'Temporary Shelter Setup', assignee: 'UNICEF', status: 'Pending', priority: 'Medium', date: 'Oct 26, 2026' },
  ]);

  let displayedTasks = tasks;
  if (role === 'ngo') {
    // NGO sees only tasks assigned to them
    displayedTasks = tasks.filter(t => t.assignee.toLowerCase() === (user?.displayName || '').toLowerCase() || t.assignee === 'Care India'); // Hardcoded Care India for demo
  } else if (role === 'volunteer') {
    // Volunteers see open tasks or tasks assigned to local volunteers
    displayedTasks = tasks.filter(t => t.assignee === 'Local Volunteers' || t.status === 'Pending');
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed': 
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/50">
            <CheckCircle2 className="w-3.5 h-3.5" /> {status}
          </span>
        );
      case 'In Progress': 
        return (
           <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-brand-blue border border-blue-200/50">
            <Clock className="w-3.5 h-3.5" /> {status}
          </span>
        );
      default: 
        return (
           <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            <AlertCircle className="w-3.5 h-3.5" /> {status}
          </span>
        );
    }
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      'Critical': 'text-red-700 bg-red-50 border-red-200/50',
      'High': 'text-orange-700 bg-orange-50 border-orange-200/50',
      'Medium': 'text-amber-700 bg-amber-50 border-amber-200/50',
      'Low': 'text-slate-700 bg-slate-50 border-slate-200/50'
    };
    return <span className={`px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider border ${styles[priority]}`}>{priority}</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Tasks</h1>
          <p className="text-slate-500 text-sm mt-1">
            {role === 'government' ? 'Manage and track relief operations across all zones.' : 
             role === 'ngo' ? 'Track and update your assigned missions.' :
             'View and join available ground tasks.'}
          </p>
        </div>
        {role === 'government' && (
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Task
          </button>
        )}
      </div>

      <div className="card overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between bg-white">
          <div className="flex gap-2 flex-1">
             <div className="relative w-full max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search tasks by ID or name..." 
                  className="input-field pl-9 py-2"
                />
             </div>
             <button className="btn-secondary flex items-center gap-2 py-2">
                <Filter className="w-4 h-4 text-slate-500" />
                <span className="hidden sm:inline">Filter</span>
             </button>
          </div>
          <div className="flex items-center text-sm text-slate-500">
             Showing {displayedTasks.length} tasks
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1 cursor-pointer hover:text-slate-700">
                   Task Details <ArrowUpDown className="w-3 h-3" />
                </th>
                <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Assignee</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-3.5 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {displayedTasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                     <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900">{task.title}</span>
                        <span className="text-xs text-slate-500 mt-0.5 font-mono">{task.id}</span>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-bold">
                           {task.assignee.charAt(0)}
                        </div>
                        <span className="text-sm text-slate-600 font-medium">{task.assignee}</span>
                     </div>
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(task.status)}</td>
                  <td className="px-6 py-4">{getPriorityBadge(task.priority)}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{task.date}</td>
                  <td className="px-6 py-4 text-right">
                    {role === 'ngo' ? (
                      <button className="text-brand-blue hover:bg-brand-blue/10 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">
                        Update Progress
                      </button>
                    ) : role === 'volunteer' ? (
                      <button className="text-brand-orange hover:bg-brand-orange/10 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">
                        Join Task
                      </button>
                    ) : (
                      <button className="text-slate-400 hover:text-slate-900 transition-colors p-1.5 rounded-md hover:bg-slate-200/50 opacity-0 group-hover:opacity-100">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 bg-white flex justify-between items-center">
           <button className="btn-secondary py-1.5 text-sm" disabled>Previous</button>
           <div className="flex gap-1 text-sm">
              <button className="w-8 h-8 flex items-center justify-center rounded-md bg-brand-blue text-white font-medium">1</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 font-medium">2</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 font-medium">3</button>
              <span className="w-8 h-8 flex items-center justify-center text-slate-400">...</span>
           </div>
           <button className="btn-secondary py-1.5 text-sm">Next</button>
        </div>
      </div>
    </div>
  );
};

export default TaskManagement;
