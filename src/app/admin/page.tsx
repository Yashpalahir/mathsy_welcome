"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Users, 
  UserCheck, 
  Search, 
  Download, 
  LayoutDashboard, 
  Table as TableIcon,
  RefreshCcw,
  GraduationCap
} from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'visitors' | 'admissions'>('visitors');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: result, error } = await supabase
        .from(activeTab)
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setData(result || []);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const filteredData = data.filter(item => 
    item.student_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.parent_mobile?.includes(searchQuery)
  );

  const exportToCSV = () => {
    if (filteredData.length === 0) return;
    
    const headers = Object.keys(filteredData[0]).join(',');
    const rows = filteredData.map(row => 
      Object.values(row).map(value => `"${value}"`).join(',')
    ).join('\n');
    
    const csvContent = `data:text/csv;charset=utf-8,${headers}\n${rows}`;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeTab}_data_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <LayoutDashboard className="w-8 h-8 text-indigo-600" />
              Admin Dashboard
            </h1>
            <p className="text-slate-500 mt-1">Manage registrations and admissions for Mathsy.</p>
          </div>

          <button 
            onClick={exportToCSV}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-all font-semibold"
          >
            <Download className="w-5 h-5 text-indigo-600" />
            Export to CSV
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-6 bg-indigo-600 rounded-3xl text-white shadow-xl shadow-indigo-100 flex items-center justify-between group overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-indigo-100 font-medium">Total Visitors</p>
              <h3 className="text-4xl font-bold mt-1">
                {activeTab === 'visitors' ? data.length : '...'}
              </h3>
            </div>
            <Users className="w-20 h-20 absolute -right-4 -bottom-4 text-indigo-500/50 group-hover:scale-110 transition-transform" />
          </div>
          
          <div className="p-6 bg-blue-600 rounded-3xl text-white shadow-xl shadow-blue-100 flex items-center justify-between group overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-blue-100 font-medium">Confirmed Admissions</p>
              <h3 className="text-4xl font-bold mt-1">
                {activeTab === 'admissions' ? data.length : '...'}
              </h3>
            </div>
            <UserCheck className="w-20 h-20 absolute -right-4 -bottom-4 text-blue-500/50 group-hover:scale-110 transition-transform" />
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-8 space-y-6">
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => setActiveTab('visitors')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'visitors' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              Visitor List
            </button>
            <button 
              onClick={() => setActiveTab('admissions')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'admissions' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              Admission List
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text"
                placeholder="Search by student name or mobile..."
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={fetchData}
              className="p-3 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-slate-100 transition-all"
            >
              <RefreshCcw className={`w-5 h-5 text-slate-600 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-sm font-bold text-slate-600">Student Name</th>
                  <th className="px-6 py-4 text-sm font-bold text-slate-600">Class</th>
                  <th className="px-6 py-4 text-sm font-bold text-slate-600">Board</th>
                  <th className="px-6 py-4 text-sm font-bold text-slate-600">Parent Name</th>
                  <th className="px-6 py-4 text-sm font-bold text-slate-600">Mobile</th>
                  <th className="px-6 py-4 text-sm font-bold text-slate-600 text-end">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan={6} className="px-6 py-8">
                        <div className="h-4 bg-slate-100 rounded w-full"></div>
                      </td>
                    </tr>
                  ))
                ) : filteredData.length > 0 ? (
                  filteredData.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-800">{item.student_name}</td>
                      <td className="px-6 py-4 text-slate-600">{item.class}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full">
                          {item.board}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{item.parent_name}</td>
                      <td className="px-6 py-4 text-slate-600 font-mono text-sm">{item.parent_mobile}</td>
                      <td className="px-6 py-4 text-slate-400 text-xs text-end">
                        {new Date(item.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                      <TableIcon className="w-12 h-12 mx-auto mb-2 opacity-20" />
                      No data found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
