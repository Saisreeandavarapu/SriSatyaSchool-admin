import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Calendar,
  ShieldAlert,
  CheckCircle,
  FileText,
  IndianRupee,
  GraduationCap,
  Users,
  Droplets,
  BookOpen,
  UserCheck,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const InputField: React.FC<{
  label: string;
  required?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}> = ({ label, required, icon, children }) => (
  <div className="group">
    <label className="block text-xs font-semibold text-slate-500 mb-2 tracking-wide uppercase">
      {label}
      {required && <span className="text-rose-500 ml-0.5">*</span>}
    </label>
    <div className="relative">
      {icon && (
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors duration-200 pointer-events-none z-10">
          {icon}
        </span>
      )}
      <div className={icon ? 'pl-10' : ''}>{children}</div>
    </div>
  </div>
);

const inputClass =
  'w-full py-3 pr-4 border border-slate-200 rounded-xl text-sm text-slate-700 bg-white placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-400/30 focus:border-indigo-400 focus:outline-none transition-all duration-200 hover:border-slate-300';
const selectClass =
  'w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-700 bg-white focus:ring-2 focus:ring-indigo-400/30 focus:border-indigo-400 focus:outline-none transition-all duration-200 hover:border-slate-300 appearance-none cursor-pointer';

const SectionHeader: React.FC<{
  step: number;
  title: string;
  subtitle: string;
  color: string;
  icon: React.ReactNode;
}> = ({ step, title, subtitle, color, icon }) => {
  const colorMap: Record<string, string> = {
    indigo: 'from-indigo-500 to-indigo-600 shadow-indigo-200',
    purple: 'from-purple-500 to-violet-600 shadow-purple-200',
    emerald: 'from-emerald-500 to-teal-600 shadow-emerald-200',
    amber: 'from-amber-500 to-orange-500 shadow-amber-200',
  };
  const borderMap: Record<string, string> = {
    indigo: 'border-indigo-100 bg-indigo-50/60',
    purple: 'border-purple-100 bg-purple-50/60',
    emerald: 'border-emerald-100 bg-emerald-50/60',
    amber: 'border-amber-100 bg-amber-50/60',
  };
  const textMap: Record<string, string> = {
    indigo: 'text-indigo-700',
    purple: 'text-purple-700',
    emerald: 'text-emerald-700',
    amber: 'text-amber-700',
  };

  return (
    <div className={`flex items-center gap-4 p-4 rounded-2xl border ${borderMap[color]} mb-5`}>
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center shadow-md flex-shrink-0`}>
        <span className="text-white">{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-bold uppercase tracking-widest ${textMap[color]}`}>
            Step {step}
          </span>
        </div>
        <h4 className="text-sm font-bold text-slate-800 leading-tight">{title}</h4>
        <p className="text-xs text-slate-500 mt-0.5 truncate">{subtitle}</p>
      </div>
      <ChevronRight className={`w-4 h-4 ${textMap[color]} opacity-50 flex-shrink-0`} />
    </div>
  );
};

export const StudentAdmissionForm: React.FC = () => {
  const { addStudent } = useApp();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    gender: 'Male',
    email: '',
    phone: '',
    bloodGroup: 'O+',
    class: 'Class 10',
    section: 'A',
    rollNumber: '',
    admissionDate: new Date().toISOString().split('T')[0],
    fatherName: '',
    motherName: '',
    guardianPhone: '',
    guardianEmail: '',
    status: 'Active' as 'Active' | 'Inactive',
    feesPaid: 0,
    feesTotal: 60000,
    photo: '',
  });

  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const classes = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
  const sections = ['A', 'B', 'C', 'D'];
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const genders = ['Male', 'Female', 'Other'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'feesPaid' || name === 'feesTotal' ? Number(value) : value,
    }));
  };

  const blankForm = {
    firstName: '', lastName: '', dob: '', gender: 'Male', email: '', phone: '',
    bloodGroup: 'O+', class: 'Class 10', section: 'A', rollNumber: '',
    admissionDate: new Date().toISOString().split('T')[0], fatherName: '', motherName: '',
    guardianPhone: '', guardianEmail: '', status: 'Active' as const, feesPaid: 0, feesTotal: 60000, photo: '',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.dob || !formData.rollNumber || !formData.fatherName || !formData.guardianPhone) {
      setNotification({ type: 'error', message: 'Please fill out all required fields (marked with *).' });
      return;
    }
    try {
      addStudent(formData);
      setNotification({ type: 'success', message: `Admission for ${formData.firstName} ${formData.lastName} submitted successfully!` });
      setFormData(blankForm);
      setTimeout(() => setNotification(null), 5000);
    } catch {
      setNotification({ type: 'error', message: 'Something went wrong. Please try again.' });
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5 page-enter pb-10">

      {/* ── Hero Banner ── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 p-6 md:p-8 shadow-xl shadow-indigo-200">
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <div className="absolute bottom-0 left-16 w-24 h-24 rounded-full bg-white/5 pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-5 h-5 text-indigo-200" />
              <span className="text-indigo-200 text-xs font-semibold uppercase tracking-widest">New Enrollment</span>
            </div>
            <h2 className="text-white text-2xl font-extrabold leading-tight">Student Admission Form</h2>
            <p className="text-indigo-200 text-sm mt-1.5 max-w-lg">
              Complete all sections to register a new student. Fields marked with <span className="text-rose-300 font-bold">*</span> are mandatory.
            </p>
          </div>
          <div className="sm:text-right">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/20 rounded-xl px-4 py-2.5">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white text-xs font-semibold">Session 2025–26</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Toast Notification ── */}
      {notification && (
        <div className={`flex items-start gap-3 px-5 py-4 rounded-2xl shadow-lg border text-sm font-medium transition-all duration-300 ${
          notification.type === 'success'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
            : 'bg-rose-50 border-rose-200 text-rose-800'
        }`}>
          {notification.type === 'success'
            ? <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
            : <ShieldAlert className="w-5 h-5 text-rose-500 mt-0.5 flex-shrink-0" />}
          <span>{notification.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* ── Section 1: Personal Details ── */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 pt-6">
            <SectionHeader
              step={1}
              title="Student Personal Details"
              subtitle="Identity information — name, DOB, gender & contact"
              color="indigo"
              icon={<User className="w-5 h-5" />}
            />
          </div>
          <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-5">

            <InputField label="First Name" required icon={<User className="w-4 h-4" />}>
              <input
                type="text" name="firstName" value={formData.firstName}
                onChange={handleChange} placeholder="e.g. Arjun"
                className={`${inputClass} pl-10`} required
              />
            </InputField>

            <InputField label="Last Name" required icon={<User className="w-4 h-4" />}>
              <input
                type="text" name="lastName" value={formData.lastName}
                onChange={handleChange} placeholder="e.g. Sharma"
                className={`${inputClass} pl-10`} required
              />
            </InputField>

            <InputField label="Date of Birth" required icon={<Calendar className="w-4 h-4" />}>
              <input
                type="date" name="dob" value={formData.dob}
                onChange={handleChange}
                className={`${inputClass} pl-10`} required
              />
            </InputField>

            <InputField label="Gender" required>
              <div className="flex gap-2">
                {genders.map(g => (
                  <button
                    key={g} type="button"
                    onClick={() => setFormData(prev => ({ ...prev, gender: g }))}
                    className={`flex-1 py-3 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                      formData.gender === g
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </InputField>

            <InputField label="Blood Group" required icon={<Droplets className="w-4 h-4" />}>
              <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className={`${selectClass} pl-10`}>
                {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
              </select>
            </InputField>

            <InputField label="Status" required>
              <select name="status" value={formData.status} onChange={handleChange as React.ChangeEventHandler<HTMLSelectElement>} className={selectClass}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </InputField>

            <InputField label="Email Address" icon={<Mail className="w-4 h-4" />}>
              <input
                type="email" name="email" value={formData.email}
                onChange={handleChange} placeholder="student@example.com"
                className={`${inputClass} pl-10`}
              />
            </InputField>

            <InputField label="Phone Number" icon={<Phone className="w-4 h-4" />}>
              <input
                type="tel" name="phone" value={formData.phone}
                onChange={handleChange} placeholder="+91 98765 43210"
                className={`${inputClass} pl-10`}
              />
            </InputField>

            <InputField label="Photo URL">
              <input
                type="url" name="photo" value={formData.photo}
                onChange={handleChange} placeholder="https://example.com/photo.jpg"
                className={`${inputClass} px-4`}
              />
            </InputField>

          </div>
        </div>

        {/* ── Section 2: Academic Placement ── */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 pt-6">
            <SectionHeader
              step={2}
              title="Academic Placement"
              subtitle="Class, section, roll number & admission details"
              color="purple"
              icon={<BookOpen className="w-5 h-5" />}
            />
          </div>
          <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-5">

            <InputField label="Class / Standard" required icon={<GraduationCap className="w-4 h-4" />}>
              <select name="class" value={formData.class} onChange={handleChange} className={`${selectClass} pl-10`}>
                {classes.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </InputField>

            <InputField label="Section" required>
              <div className="flex gap-2">
                {sections.map(s => (
                  <button
                    key={s} type="button"
                    onClick={() => setFormData(prev => ({ ...prev, section: s }))}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold border transition-all duration-200 ${
                      formData.section === s
                        ? 'bg-violet-600 border-violet-600 text-white shadow-md shadow-violet-200'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-violet-300 hover:text-violet-600'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </InputField>

            <InputField label="Roll Number" required icon={<FileText className="w-4 h-4" />}>
              <input
                type="text" name="rollNumber" value={formData.rollNumber}
                onChange={handleChange} placeholder="e.g. 10A03"
                className={`${inputClass} pl-10`} required
              />
            </InputField>

            <InputField label="Admission Date" required icon={<Calendar className="w-4 h-4" />}>
              <input
                type="date" name="admissionDate" value={formData.admissionDate}
                onChange={handleChange}
                className={`${inputClass} pl-10`} required
              />
            </InputField>

            <InputField label="Total Yearly Fees (₹)" icon={<IndianRupee className="w-4 h-4" />}>
              <input
                type="number" name="feesTotal" value={formData.feesTotal}
                onChange={handleChange} min={0}
                className={`${inputClass} pl-10`}
              />
            </InputField>

            <InputField label="Initial Fees Paid (₹)" icon={<IndianRupee className="w-4 h-4" />}>
              <input
                type="number" name="feesPaid" value={formData.feesPaid}
                onChange={handleChange} min={0}
                className={`${inputClass} pl-10`}
              />
            </InputField>

          </div>

          {/* Fees Summary Bar */}
          {formData.feesTotal > 0 && (
            <div className="mx-6 mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="font-semibold text-slate-600">Fee Collection Progress</span>
                <span className="font-bold text-indigo-600">
                  {Math.round((formData.feesPaid / formData.feesTotal) * 100)}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.round((formData.feesPaid / formData.feesTotal) * 100))}%` }}
                />
              </div>
              <div className="flex justify-between mt-2.5 text-[11px] text-slate-400 font-medium">
                <span>Paid: <strong className="text-emerald-600">₹{formData.feesPaid.toLocaleString()}</strong></span>
                <span>Due: <strong className="text-rose-500">₹{Math.max(0, formData.feesTotal - formData.feesPaid).toLocaleString()}</strong></span>
                <span>Total: <strong className="text-slate-600">₹{formData.feesTotal.toLocaleString()}</strong></span>
              </div>
            </div>
          )}
        </div>

        {/* ── Section 3: Guardian Information ── */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 pt-6">
            <SectionHeader
              step={3}
              title="Guardian Information"
              subtitle="Parent / guardian contact details for communication"
              color="emerald"
              icon={<Users className="w-5 h-5" />}
            />
          </div>
          <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">

            <InputField label="Father's Name" required icon={<UserCheck className="w-4 h-4" />}>
              <input
                type="text" name="fatherName" value={formData.fatherName}
                onChange={handleChange} placeholder="Enter father's full name"
                className={`${inputClass} pl-10`} required
              />
            </InputField>

            <InputField label="Mother's Name" icon={<UserCheck className="w-4 h-4" />}>
              <input
                type="text" name="motherName" value={formData.motherName}
                onChange={handleChange} placeholder="Enter mother's full name"
                className={`${inputClass} pl-10`}
              />
            </InputField>

            <InputField label="Guardian Phone" required icon={<Phone className="w-4 h-4" />}>
              <input
                type="tel" name="guardianPhone" value={formData.guardianPhone}
                onChange={handleChange} placeholder="Primary contact number"
                className={`${inputClass} pl-10`} required
              />
            </InputField>

            <InputField label="Guardian Email" icon={<Mail className="w-4 h-4" />}>
              <input
                type="email" name="guardianEmail" value={formData.guardianEmail}
                onChange={handleChange} placeholder="guardian@example.com"
                className={`${inputClass} pl-10`}
              />
            </InputField>

          </div>
        </div>

        {/* ── Form Actions ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl border border-slate-100 shadow-sm px-6 py-5">
          <p className="text-xs text-slate-400 order-2 sm:order-1">
            <span className="text-rose-500 font-bold">*</span> Required fields must be completed before submission.
          </p>
          <div className="flex items-center gap-3 order-1 sm:order-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setFormData(blankForm)}
              className="flex-1 sm:flex-none px-6 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold transition-all duration-200"
            >
              Reset
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-none px-8 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <GraduationCap className="w-4 h-4" />
              Submit Admission
            </button>
          </div>
        </div>

      </form>
    </div>
  );
};
