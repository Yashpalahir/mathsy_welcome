"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';
import { useState } from 'react';
import { CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const admissionSchema = z.object({
  student_name: z.string().min(2, 'Name is too short'),
  class: z.string().min(1, 'Please select a class'),
  board: z.string().min(1, 'Please select a board'),
  parent_name: z.string().min(2, 'Name is too short'),
  parent_mobile: z.string().regex(/^[0-9]{10}$/, 'Enter a valid 10-digit mobile number'),
  address: z.string().min(10, 'Please provide a complete address'),
  preferred_batch: z.string().min(1, 'Please select a batch time'),
  subjects_interested: z.string().min(1, 'Please select subjects'),
  school_timing: z.string().min(1, 'Please provide school timing'),
  previous_school: z.string().optional(),
  remarks: z.string().optional(),
});

type AdmissionFormData = z.infer<typeof admissionSchema>;

export default function AdmissionForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionSchema),
  });

  const onSubmit = async (data: AdmissionFormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const { error: supabaseError } = await supabase.from('admissions').insert([data]);

      if (supabaseError) throw supabaseError;

      // Call WhatsApp Simulation API
      await fetch('/api/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: data.parent_mobile,
          message: `Thank you for trusting Mathsy 💙 We promise to guide your child towards success and excellence 📚✨`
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
        className="p-10 text-center bg-white rounded-2xl shadow-2xl border border-blue-100 flex flex-col items-center gap-6"
      >
        <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shadow-inner">
          <Sparkles className="w-12 h-12" />
        </div>
        <div className="space-y-2">
          <h3 className="text-3xl font-bold text-slate-800">Admission Confirmed! 💙</h3>
          <p className="text-slate-500 text-lg">
            Thank you for trusting Mathsy. We assure you that your child will achieve their goals with us.
          </p>
        </div>
        <button 
          onClick={() => setIsSuccess(false)}
          className="mt-4 px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200"
        >
          Submit Another 
        </button>
      </motion.div>
    );
  }

  return (
    <div className="p-8 bg-white rounded-2xl shadow-xl border border-slate-100 max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold text-slate-800 mb-8 border-b pb-4 border-slate-100">
        Admission Details
      </h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-600">Student Name</label>
            <input
              {...register('student_name')}
              className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 ${errors.student_name ? 'border-red-500' : 'border-slate-200'}`}
              placeholder="Full Name"
            />
            {errors.student_name && <p className="text-xs text-red-500">{errors.student_name.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-600">Class / Standard</label>
            <select
              {...register('class')}
              className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 ${errors.class ? 'border-red-500' : 'border-slate-200'}`}
            >
              <option value="">Select Class</option>
              {[6, 7, 8, 9, 10, 11, 12].map((num) => (
                <option key={num} value={`${num}th`}>{num}th Standard</option>
              ))}
            </select>
            {errors.class && <p className="text-xs text-red-500">{errors.class.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-600">Board</label>
            <select
              {...register('board')}
              className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 ${errors.board ? 'border-red-500' : 'border-slate-200'}`}
            >
              <option value="">Select Board</option>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="State Board">State Board</option>
            </select>
            {errors.board && <p className="text-xs text-red-500">{errors.board.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-600">Parent Mobile Number</label>
            <input
              {...register('parent_mobile')}
              className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 ${errors.parent_mobile ? 'border-red-500' : 'border-slate-200'}`}
              placeholder="10 digit number"
              type="tel"
            />
            {errors.parent_mobile && <p className="text-xs text-red-500">{errors.parent_mobile.message}</p>}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-600">Parent Name</label>
          <input
            {...register('parent_name')}
            className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 ${errors.parent_name ? 'border-red-500' : 'border-slate-200'}`}
            placeholder="Guardian's Full Name"
          />
          {errors.parent_name && <p className="text-xs text-red-500">{errors.parent_name.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-600">Permanent Address</label>
          <textarea
            {...register('address')}
            rows={3}
            className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 ${errors.address ? 'border-red-500' : 'border-slate-200'}`}
            placeholder="House No, Area, City"
          />
          {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-600">Preferred Batch</label>
            <select
              {...register('preferred_batch')}
              className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 ${errors.preferred_batch ? 'border-red-500' : 'border-slate-200'}`}
            >
              <option value="">Select Batch Time</option>
              <option value="Morning">Morning Batch</option>
              <option value="Afternoon">Afternoon Batch</option>
              <option value="Evening">Evening Batch</option>
            </select>
            {errors.preferred_batch && <p className="text-xs text-red-500">{errors.preferred_batch.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-600">Subjects Interested</label>
            <select
              {...register('subjects_interested')}
              className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 ${errors.subjects_interested ? 'border-red-500' : 'border-slate-200'}`}
            >
              <option value="">Select Subjects</option>
              <option value="Maths">Mathematics</option>
              <option value="Science">Science</option>
              <option value="Social Science">Social Science</option>
              <option value="English">English</option>
              <option value="Both">Maths & Science</option>
              <option value="All">All Subjects</option>
            </select>
            {errors.subjects_interested && <p className="text-xs text-red-500">{errors.subjects_interested.message}</p>}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-600">School Timing</label>
          <input
            {...register('school_timing')}
            className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 ${errors.school_timing ? 'border-red-500' : 'border-slate-200'}`}
            placeholder="e.g. 8:00 AM - 2:00 PM"
          />
          {errors.school_timing && <p className="text-xs text-red-500">{errors.school_timing.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-600">School Name (Optional)</label>
          <input
            {...register('previous_school')}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400"
            placeholder="Current or last school name"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-600">Any Remarks (Optional)</label>
          <textarea
            {...register('remarks')}
            rows={2}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400"
            placeholder="Anything else you'd like to tell us?"
          />
        </div>

        {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">{error}</div>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-xl shadow-xl hover:shadow-blue-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3 text-lg"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Processing Admission...
            </>
          ) : (
            'Confirm Admission'
          )}
        </button>
      </form>
    </div>
  );
}
