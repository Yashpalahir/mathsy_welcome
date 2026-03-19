import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-50 dark:bg-slate-900/50 py-12 px-6 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center text-white">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">Mathsy</span>
          </div>
          <p className="text-sm text-slate-500 max-w-xs">
            Every great journey begins with the right guidance. Empowering students to excel in mathematics and science.
          </p>
        </div>
        
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Contact Us</h3>
          <ul className="space-y-2 text-sm text-slate-500">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-indigo-500" /> +91 999 888 7777
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-indigo-500" /> hello@mathsy.com
            </li>
            <li className="flex items-center gap-2 text-start">
              <MapPin className="w-4 h-4 text-indigo-500 shrink-0" /> Mathsy Academy, Sector 123, Future City
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Quick Links</h3>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
            <li><a href="#" className="hover:text-indigo-600">Our Batches</a></li>
            <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Mathsy Coaching Institute. All rights reserved.
      </div>
    </footer>
  );
}
