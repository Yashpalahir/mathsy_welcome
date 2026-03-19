"use client";

import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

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
      <div className="flex gap-6 items-center">
        <Link href="/confirm-admission" className="text-sm font-medium hover:text-indigo-600 transition-colors">
          Confirm Admission
        </Link>
      </div>
    </nav>
  );
}
