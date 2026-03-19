"use client";

import Link from 'next/link';
import { GraduationCap, ChevronDown, Users, UserCheck } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110">
          <GraduationCap className="w-6 h-6" />
        </div>
        <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
          Mathsy
        </span>
      </Link>
      <div className="flex gap-8 items-center">
        {/* Reports Dropdown */}
        <div className="relative group/menu">
          <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors py-2">
            Reports
            <ChevronDown className="w-4 h-4" />
          </button>
          
          <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-200 transform translate-y-2 group-hover/menu:translate-y-0 z-50 overflow-hidden">
            <Link 
              href="/admin?tab=visitors" 
              className="flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors border-b border-slate-50"
            >
              <Users className="w-4 h-4" />
              Visitor List
            </Link>
            <Link 
              href="/admin?tab=admissions" 
              className="flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
            >
              <UserCheck className="w-4 h-4" />
              Admission List
            </Link>
          </div>
        </div>

        <Link href="/admin" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
          Admin Dashboard
        </Link>
        
        <Link href="/confirm-admission" className="text-sm font-bold px-5 py-2.5 gradient-bg text-white rounded-xl hover:shadow-lg hover:shadow-indigo-200 transition-all active:scale-[0.98]">
          Confirm Admission
        </Link>
      </div>
    </nav>
  );
}
