import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AdmissionForm from '@/components/AdmissionForm';
import { ShieldCheck } from 'lucide-react';

export default function ConfirmAdmission() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-bold text-sm tracking-wide uppercase">
            Admission Portal
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900">
              Confirm Your <span className="text-blue-600">Admission</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Secure your child&apos;s future with expert guidance. Please fill out the form below to complete the admission process.
            </p>
          </div>

          <div className="mt-12">
            <AdmissionForm />
          </div>

          <div className="mt-12 p-6 bg-white rounded-2xl border border-slate-200 flex items-center justify-center gap-4 max-w-lg mx-auto shadow-sm">
            <ShieldCheck className="w-8 h-8 text-green-500" />
            <p className="text-sm text-slate-600 text-left">
              Your data is safe with us. We use premium security protocols to protect your personal information.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
