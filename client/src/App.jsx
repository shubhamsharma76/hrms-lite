import { useEffect, useState } from 'react';
import * as api from './api';
import { Trash2, UserPlus, CheckCircle, XCircle, Users, Calendar, Activity } from 'lucide-react';

function App() {
  const [employees, setEmployees] = useState([]);
  const [summary, setSummary] = useState({ total_employees: 0, present_today: 0 });
  const [form, setForm] = useState({ name: '', email: '', employee_id: '', department: '' });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [empData, summaryData] = await Promise.all([api.getEmployees(), api.getSummary()]);
      setEmployees(empData);
      setSummary(summaryData);
    } catch (err) { console.error("Load failed", err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.addEmployee(form);
      setForm({ name: '', email: '', employee_id: '', department: '' });
      loadData();
    } catch (err) { alert(err.response?.data?.detail || "Error adding employee"); }
  };

  const handleAtt = async (empId, status) => {
    const date = new Date().toISOString().split('T')[0];
    await api.markAttendance({ employee_id: empId, date, status });
    loadData();
    alert(`Marked ${status} for today`);
  };

  const viewHistory = async (empId, name) => {
    const history = await api.getAttendanceHistory(empId);
    if (history.length === 0) return alert(`No records for ${name}`);
    const list = history.map(h => `${h.date}: ${h.status}`).join('\n');
    alert(`Attendance History for ${name}:\n\n${list}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-10 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 p-2 rounded-lg text-white"><Users size={28}/></div>
          <h1 className="text-3xl font-extrabold tracking-tight">HRMS <span className="text-blue-600 font-light">Lite</span></h1>
        </header>

        {/* Dashboard Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full text-blue-600"><Users size={24}/></div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Employees</p>
              <h3 className="text-2xl font-bold">{summary.total_employees}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="bg-emerald-100 p-3 rounded-full text-emerald-600"><Activity size={24}/></div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Present Today</p>
              <h3 className="text-2xl font-bold">{summary.present_today}</h3>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 h-fit">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-700"><UserPlus size={20}/> New Employee</h2>
            <div className="space-y-4">
              <input placeholder="NAME" required className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              <input placeholder="EMAIL" required type="email" className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              <input placeholder="EMPLOYEE ID" required className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" value={form.employee_id} onChange={e => setForm({...form, employee_id: e.target.value})} />
              <input placeholder="DEPARTMENT" required className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" value={form.department} onChange={e => setForm({...form, department: e.target.value})} />
              <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 shadow-lg transition-all">Save Employee</button>
            </div>
          </form>

          {/* List */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden text-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider">
                <tr><th className="p-5">Employee</th><th className="p-5">Dept</th><th className="p-5 text-center">Attendance</th><th className="p-5"></th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {employees.map(emp => (
                  <tr key={emp.id} className="hover:bg-slate-50/50">
                    <td className="p-5">
                      <p className="font-bold text-slate-800">{emp.name}</p>
                      <button onClick={() => viewHistory(emp.employee_id, emp.name)} className="text-[10px] text-blue-500 hover:underline flex items-center gap-1 mt-1">
                        <Calendar size={10}/> View History
                      </button>
                    </td>
                    <td className="p-5"><span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-medium">{emp.department}</span></td>
                    <td className="p-5 text-center">
                      <div className="flex justify-center gap-3">
                        <button onClick={() => handleAtt(emp.employee_id, 'Present')} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"><CheckCircle size={22}/></button>
                        <button onClick={() => handleAtt(emp.employee_id, 'Absent')} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"><XCircle size={22}/></button>
                      </div>
                    </td>
                    <td className="p-5">
                      <button onClick={() => api.deleteEmployee(emp.id).then(loadData)} className="text-slate-300 hover:text-rose-500 transition-colors"><Trash2 size={20}/></button>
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
export default App;