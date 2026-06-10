import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Mail, 
  Phone, 
  BookOpen, 
  GraduationCap, 
  Calendar,
  X,
  Sparkles,
  ClipboardList
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const TeacherDetails: React.FC = () => {
  const { teachers, addTeacher, deleteTeacher } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Teacher form state
  const [newTeacher, setNewTeacher] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: 'Female',
    subject: 'Mathematics',
    classTeacherOf: 'None',
    joinDate: new Date().toISOString().split('T')[0],
    status: 'Active' as 'Active' | 'On Leave',
    qualification: '',
    photo: ''
  });

  const subjects = ['All', 'Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology', 'English', 'Social Studies', 'Hindi', 'Computer Science'];
  const statusOptions = ['Active', 'On Leave'];

  // Filter teachers
  const filteredTeachers = teachers.filter(teacher => {
    const fullName = `${teacher.firstName} ${teacher.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(searchQuery.toLowerCase()) || 
                          teacher.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          teacher.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || teacher.subject === selectedSubject;

    return matchesSearch && matchesSubject;
  });

  // Calculate statistics
  const activeCount = teachers.filter(t => t.status === 'Active').length;
  const leaveCount = teachers.filter(t => t.status === 'On Leave').length;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacher.firstName || !newTeacher.lastName || !newTeacher.email || !newTeacher.qualification) {
      alert('Please fill out all required fields.');
      return;
    }

    addTeacher(newTeacher);
    setShowAddModal(false);
    // Reset Form
    setNewTeacher({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      gender: 'Female',
      subject: 'Mathematics',
      classTeacherOf: 'None',
      joinDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      qualification: '',
      photo: ''
    });
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove teacher ${name}?`)) {
      deleteTeacher(id);
    }
  };

  return (
    <div className="space-y-6 page-enter pb-8">
      {/* Top statistics section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Total Faculty</span>
            <h4 className="text-2xl font-extrabold text-slate-800">{teachers.length}</h4>
            <span className="text-[11px] text-slate-400">Enrolled educators</span>
          </div>
          <div className="p-3.5 rounded-xl bg-indigo-50 text-indigo-600">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Active Staff</span>
            <h4 className="text-2xl font-extrabold text-emerald-600">{activeCount}</h4>
            <span className="text-[11px] text-slate-400">Actively teaching</span>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-600">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">On Leave</span>
            <h4 className="text-2xl font-extrabold text-amber-600">{leaveCount}</h4>
            <span className="text-[11px] text-slate-400">Absent / Medical Leave</span>
          </div>
          <div className="p-3.5 rounded-xl bg-amber-50 text-amber-600">
            <ClipboardList className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Control bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 max-w-2xl">
          {/* Search */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search teachers by name or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none bg-slate-50/50"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.8" />
          </div>
          {/* Subject Filter */}
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-slate-400" />
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-2.5 py-1.8 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
            >
              {subjects.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Add Faculty Button */}
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/10 transition-all duration-200 self-end sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Faculty</span>
        </button>
      </div>

      {/* Grid of Teachers Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeachers.length > 0 ? (
          filteredTeachers.map((teacher) => (
            <div 
              key={teacher.id} 
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200 relative group"
            >
              {/* Header card color block */}
              <div className="h-16 bg-gradient-to-r from-indigo-900 to-indigo-850 flex justify-end p-3 relative">
                <button
                  onClick={() => handleDelete(teacher.id, `${teacher.firstName} ${teacher.lastName}`)}
                  className="p-1 bg-white/10 hover:bg-white/20 text-white/80 hover:text-white rounded-lg transition-colors absolute top-3 right-3"
                  title="Remove Faculty"
                >
                  <Trash2 className="w-3.8 h-3.8" />
                </button>
              </div>

              {/* Avatar position offset */}
              <div className="px-6 pb-6 pt-0 flex-1 flex flex-col items-center -mt-10">
                <img 
                  src={teacher.photo} 
                  alt={teacher.firstName} 
                  className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-md mb-3"
                />
                
                <h4 className="font-bold text-slate-800 text-base text-center leading-snug">
                  {teacher.firstName} {teacher.lastName}
                </h4>
                <p className="text-[10px] text-slate-400 font-mono font-semibold uppercase mt-0.5">{teacher.id}</p>

                {/* Status pill */}
                <span className={`mt-2 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                  teacher.status === 'Active' ? 'bg-emerald-55 text-emerald-600' : 'bg-amber-50 text-amber-600'
                }`}>
                  {teacher.status}
                </span>

                {/* Information listing */}
                <div className="w-full mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" /> Department
                    </span>
                    <span className="font-bold text-slate-800">{teacher.subject}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" /> Qualifications
                    </span>
                    <span className="font-bold text-slate-800 text-right max-w-[160px] truncate" title={teacher.qualification}>
                      {teacher.qualification}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> Class Teacher
                    </span>
                    <span className="font-bold text-slate-800">
                      {teacher.classTeacherOf !== 'None' ? teacher.classTeacherOf : '—'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                      <ClipboardList className="w-3.5 h-3.5" /> Monthly Attendance
                    </span>
                    <span className={`font-bold ${
                      teacher.attendancePercentage >= 95 ? 'text-emerald-600' : 'text-slate-800'
                    }`}>
                      {teacher.attendancePercentage}%
                    </span>
                  </div>
                </div>

                {/* Quick actions/Contacts */}
                <div className="w-full mt-5 pt-3 border-t border-slate-100 flex gap-2">
                  <a 
                    href={`mailto:${teacher.email}`}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.8 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl text-[10px] font-semibold text-slate-600 transition-colors"
                  >
                    <Mail className="w-3 h-3 text-indigo-500" />
                    <span>Email</span>
                  </a>
                  {teacher.phone && (
                    <a 
                      href={`tel:${teacher.phone}`}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.8 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl text-[10px] font-semibold text-slate-600 transition-colors"
                    >
                      <Phone className="w-3 h-3 text-indigo-500" />
                      <span>Call</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-400">
            <p className="font-semibold text-slate-500 text-sm">No teachers match the current search filters.</p>
            <p className="text-xs text-slate-400 mt-1">Try another keyword or category.</p>
          </div>
        )}
      </div>

      {/* Add Teacher Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs" 
            onClick={() => setShowAddModal(false)}
          />
          {/* Modal Container */}
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl z-55 animate-in zoom-in-95 duration-200">
            <div className="p-6 bg-gradient-to-r from-indigo-900 to-indigo-850 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Register New Faculty</h3>
                <p className="text-[10px] text-indigo-200">Add credentials for incoming teaching staff</p>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1.5 hover:bg-white/10 text-indigo-200 hover:text-white rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">First Name <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={newTeacher.firstName}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, firstName: e.target.value }))}
                    placeholder="First name"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Last Name <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={newTeacher.lastName}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, lastName: e.target.value }))}
                    placeholder="Last name"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Subject Specialty</label>
                  <select
                    value={newTeacher.subject}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none bg-slate-50"
                  >
                    {subjects.filter(s => s !== 'All').map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Status</label>
                  <select
                    value={newTeacher.status}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, status: e.target.value as 'Active' | 'On Leave' }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none bg-slate-50"
                  >
                    {statusOptions.map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Qualifications & Experience <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  required
                  value={newTeacher.qualification}
                  onChange={(e) => setNewTeacher(prev => ({ ...prev, qualification: e.target.value }))}
                  placeholder="e.g. M.Sc. Chemistry, 8 years teaching experience"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Email Address <span className="text-rose-500">*</span></label>
                  <input
                    type="email"
                    required
                    value={newTeacher.email}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="teacher@srisatya.edu.in"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Phone Contact</label>
                  <input
                    type="tel"
                    value={newTeacher.phone}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Avatar Image URL</label>
                  <input
                    type="url"
                    value={newTeacher.photo}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, photo: e.target.value }))}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Class Teacher Of</label>
                  <input
                    type="text"
                    value={newTeacher.classTeacherOf}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, classTeacherOf: e.target.value }))}
                    placeholder="e.g. Class 10-A, or None"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/10"
                >
                  Register
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
