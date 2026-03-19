"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';
import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const visitorSchema = z.object({
  student_name: z.string().min(2, 'Name is too short'),
  class: z.string().min(1, 'Please select a class'),
  board: z.string().min(1, 'Please select a board'),
  parent_name: z.string().min(2, 'Name is too short'),
  parent_mobile: z.string().regex(/^[0-9]{10}$/, 'Enter a valid 10-digit mobile number'),
});

type VisitorFormData = z.infer<typeof visitorSchema>;

export default function VisitorForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VisitorFormData>({
    resolver: zodResolver(visitorSchema),
  });

  const onSubmit = async (data: VisitorFormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const { error: supabaseError } = await supabase.from('visitors').insert([data]);

      if (supabaseError) throw supabaseError;

      // Call WhatsApp Simulation API
      await fetch('/api/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: data.parent_mobile,
          message: `Thank you for visiting Mathsy 🙏 We are खुश to have you. Let's achieve success together 🚀`
        })
      });

      setIsSuccess(true);
      reset();
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-8 text-center bg-white rounded-2xl shadow-xl border border-indigo-100 flex flex-col items-center gap-4"
      >
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800">Registration Successful!</h3>
        <p className="text-slate-500">Thank you for visiting Mathsy 🎉 We look forward to meeting you soon!</p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="mt-4 px-6 py-2 text-indigo-600 font-medium hover:bg-slate-50 rounded-lg transition-colors"
        >
          Register Another Student
        </button>
      </motion.div>
    );
  }

  return (
    <div className="p-8 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20">
      <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">
        Student Registration
      </h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Student Name</label>
          <input
            {...register('student_name')}
            placeholder="Enter Student Name"
            className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-slate-900 placeholder:text-slate-400 ${errors.student_name ? 'border-red-500' : 'border-slate-200'}`}
          />
          {errors.student_name && <p className="text-xs text-red-500 mt-1">{errors.student_name.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Class / Standard</label>
            <select
              {...register('class')}
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 transition-all outline-none bg-white text-slate-900 placeholder:text-slate-400 ${errors.class ? 'border-red-500' : 'border-slate-200'}`}
            >
              <option value="">Select Class</option>
              {[6, 7, 8, 9, 10, 11, 12].map((num) => (
                <option key={num} value={`${num}th`}>{num}th Standard</option>
              ))}
            </select>
            {errors.class && <p className="text-xs text-red-500 mt-1">{errors.class.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Board</label>
            <select
              {...register('board')}
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 transition-all outline-none bg-white text-slate-900 placeholder:text-slate-400 ${errors.board ? 'border-red-500' : 'border-slate-200'}`}
            >
              <option value="">Select Board</option>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="State Board">State Board</option>
            </select>
            {errors.board && <p className="text-xs text-red-500 mt-1">{errors.board.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Parent Name</label>
          <input
            {...register('parent_name')}
            placeholder="Enter Parent Name"
            className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-slate-900 placeholder:text-slate-400 ${errors.parent_name ? 'border-red-500' : 'border-slate-200'}`}
          />
          {errors.parent_name && <p className="text-xs text-red-500 mt-1">{errors.parent_name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Parent Mobile Number</label>
          <input
            {...register('parent_mobile')}
            placeholder="10 digit number"
            type="tel"
            className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-slate-900 placeholder:text-slate-400 ${errors.parent_mobile ? 'border-red-500' : 'border-slate-200'}`}
          />
          {errors.parent_mobile && <p className="text-xs text-red-500 mt-1">{errors.parent_mobile.message}</p>}
        </div>

        {error && (
          <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-lg shadow-lg hover:shadow-indigo-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Registering...
            </>
          ) : (
            'Register Now'
          )}
        </button>
      </form>
    </div>
  );
}
