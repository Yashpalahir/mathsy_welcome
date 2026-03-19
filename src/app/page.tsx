import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VisitorForm from '@/components/VisitorForm';
import { Star, GraduationCap, Users, Trophy, ChevronRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen relative bg-slate-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full gradient-bg opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 font-medium text-sm animate-bounce">
              <Star className="w-4 h-4 fill-indigo-700" />
              New Branch Opening Event
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Welcome to <span className="text-gradient">Mathsy</span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
              Let&apos;s Achieve Success Together 🎯 <br />
              <span className="italic opacity-80">&quot;Every great journey begins with the right guidance.&quot;</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link 
                href="/confirm-admission" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98]"
              >
                Confirm Admission Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <div className="flex items-center gap-2 px-6 py-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <Users className="w-6 h-6 text-indigo-600" />
                <div>
                  <div className="font-bold text-slate-800">500+</div>
                  <div className="text-xs text-slate-500 text-start">Happy Students</div>
                </div>
              </div>
              <div className="flex items-center gap-2 px-6 py-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <Trophy className="w-6 h-6 text-purple-600" />
                <div>
                  <div className="font-bold text-slate-800">98%</div>
                  <div className="text-xs text-slate-500 text-start">Success Rate</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md">
            <VisitorForm />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">Why Choose Mathsy?</h2>
            <p className="text-slate-500 max-w-xl mx-auto">We don&apos;t just teach, we build foundations for a brighter future.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <GraduationCap className="w-10 h-10" />,
                title: "Expert Mentorship",
                desc: "Learn from toppers and experienced teachers."
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Interactive Batches",
                desc: "Small batch sizes for personalized attention."
              },
              {
                icon: <ChevronRight className="w-10 h-10" />,
                title: "Proven Results",
                desc: "Consistent 100% first-division records."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl border border-slate-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-50 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:gradient-bg group-hover:text-white transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center space-y-8 p-12 gradient-bg rounded-[2rem] text-white shadow-2xl shadow-indigo-100">
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight">Ready to Start Your Journey?</h2>
          <p className="text-lg text-indigo-100 opacity-90 max-w-2xl mx-auto">
            Don&apos;t wait for the right moment. Create it. Join Mathsy today and take the first step towards academic excellence.
          </p>
          <div className="flex justify-center">
            <Link 
              href="/confirm-admission" 
              className="px-10 py-5 bg-white text-indigo-600 font-extrabold rounded-2xl shadow-xl hover:bg-indigo-50 transition-all active:scale-[0.98] text-lg"
            >
              Confirm Your Admission
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
