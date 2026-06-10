import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Trash2, 
  Eye, 
  X, 
  Calendar, 
  Award, 
  DollarSign, 
  School
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Student } from '../context/AppContext';

export const StudentDetails: React.FC = () => {
  const { students, deleteStudent } = useApp();
  
  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedSection, setSelectedSection] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // List of unique classes and sections for filters
  const classesList = ['All', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
  const sectionsList = ['All', 'A', 'B', 'C', 'D'];

  // Filter students based on search and selected options
  const filteredStudents = students.filter(student => {
    const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(searchQuery.toLowerCase()) || 
                          student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesClass = selectedClass === 'All' || student.class === selectedClass;
    const matchesSection = selectedSection === 'All' || student.section === selectedSection;

    return matchesSearch && matchesClass && matchesSection;
  });

  const handleDelete = (id: string, name: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal
    if (confirm(`Are you sure you want to delete student ${name}?`)) {
      deleteStudent(id);
      if (selectedStudent?.id === id) {
        setSelectedStudent(null);
      }
    }
  };

  return (
    <div className="space-y-6 page-enter pb-8 relative">
      
      {/* Search & Filtering Control Panel */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search by name, ID, or roll number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all duration-200 bg-slate-50/50"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.8" />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 self-end md:self-auto">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs text-slate-500 font-medium">Class:</span>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
            >
              {classesList.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Section:</span>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
            >
              {sectionsList.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Student Directory Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/30 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-4 px-6">Student</th>
                <th className="py-4 px-6">Class Placement</th>
                <th className="py-4 px-6">Roll Number</th>
                <th className="py-4 px-6">Attendance</th>
                <th className="py-4 px-6">Fees Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => {
                  const feePercent = (student.feesPaid / student.feesTotal) * 100;
                  const isFullyPaid = student.feesPaid >= student.feesTotal;
                  return (
                    <tr 
                      key={student.id} 
                      onClick={() => setSelectedStudent(student)}
                      className="hover:bg-slate-50/70 transition-colors cursor-pointer"
                    >
                      {/* Name/ID */}
                      <td className="py-4 px-6 flex items-center gap-3">
                        <img 
                          src={student.photo} 
                          alt={`${student.firstName} ${student.lastName}`} 
                          className="w-10 h-10 rounded-xl object-cover border border-slate-100"
                        />
                        <div>
                          <p className="font-semibold text-slate-800 text-sm leading-snug">{student.firstName} {student.lastName}</p>
                          <p className="text-[10px] text-slate-400 font-semibold">{student.id}</p>
                        </div>
                      </td>

                      {/* Class */}
                      <td className="py-4 px-6">
                        <span className="text-slate-700 font-semibold">{student.class}</span>
                        <span className="ml-1 px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[10px]">Sec {student.section}</span>
                      </td>

                      {/* Roll */}
                      <td className="py-4 px-6 font-mono text-slate-500 font-semibold">{student.rollNumber}</td>

                      {/* Attendance */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${
                            student.attendancePercentage >= 90 ? 'text-emerald-600' :
                            student.attendancePercentage >= 75 ? 'text-indigo-600' : 'text-rose-600'
                          }`}>
                            {student.attendancePercentage}%
                          </span>
                          <div className="w-16 bg-slate-100 rounded-full h-1.5 overflow-hidden hidden sm:block">
                            <div 
                              className={`h-full rounded-full ${
                                student.attendancePercentage >= 90 ? 'bg-emerald-500' :
                                student.attendancePercentage >= 75 ? 'bg-indigo-500' : 'bg-rose-500'
                              }`} 
                              style={{ width: `${student.attendancePercentage}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Fees */}
                      <td className="py-4 px-6">
                        <div>
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              isFullyPaid ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                            }`}>
                              {isFullyPaid ? 'Fully Paid' : 'Pending'}
                            </span>
                            <span className="text-slate-400 text-[10px]">
                              {Math.round(feePercent)}%
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400">
                            Paid: ₹{student.feesPaid.toLocaleString()} / ₹{student.feesTotal.toLocaleString()}
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-1.5" onClick={e => e.stopPropagation()}>
                          <button
                            onClick={() => setSelectedStudent(student)}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
                            title="View Profile"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleDelete(student.id, `${student.firstName} ${student.lastName}`, e)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                            title="Delete Student"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <p className="font-semibold text-slate-500 text-sm">No students found matching your criteria</p>
                    <p className="text-xs text-slate-400 mt-1">Try relaxing filters or search terms.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Details Inspection Modal/Panel */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop blur */}
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setSelectedStudent(null)}
          />

          {/* Drawer container */}
          <div className="relative w-full max-w-xl bg-white h-full shadow-2xl flex flex-col z-55 animate-in slide-in-from-right duration-300">
            {/* Header info */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-indigo-900 to-indigo-850 text-white">
              <div className="flex items-center gap-3">
                <School className="w-5 h-5 text-indigo-300" />
                <h3 className="font-bold text-sm">Student Profile Inspector</h3>
              </div>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="p-1.5 text-indigo-200 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Profile Card Header */}
              <div className="flex flex-col sm:flex-row items-center gap-4 border-b border-slate-100 pb-5">
                <img 
                  src={selectedStudent.photo} 
                  alt={selectedStudent.firstName} 
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-indigo-100 shadow-sm"
                />
                <div className="text-center sm:text-left">
                  <h4 className="text-lg font-bold text-slate-800 leading-snug">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </h4>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-1">
                    <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md">
                      {selectedStudent.class} - {selectedStudent.section}
                    </span>
                    <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                      Roll {selectedStudent.rollNumber}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold font-mono px-2 py-0.5 border border-slate-200 rounded-md">
                      {selectedStudent.id}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-700">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Attendance</span>
                    <p className="text-sm font-extrabold text-slate-800">{selectedStudent.attendancePercentage}%</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-indigo-100 text-indigo-700">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Fees Cleared</span>
                    <p className="text-sm font-extrabold text-slate-800">
                      {Math.round((selectedStudent.feesPaid / selectedStudent.feesTotal) * 100)}% Paid
                    </p>
                  </div>
                </div>
              </div>

              {/* Personal details accordion */}
              <div className="space-y-3">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Demographics & Details</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-xs text-slate-600 bg-slate-50/50 p-4 rounded-2xl border border-slate-150">
                  <div className="space-y-1">
                    <p className="text-slate-400 font-semibold">Date of Birth</p>
                    <p className="font-bold text-slate-800">{selectedStudent.dob}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-400 font-semibold">Gender</p>
                    <p className="font-bold text-slate-800">{selectedStudent.gender}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-400 font-semibold">Blood Group</p>
                    <p className="font-bold text-slate-800">{selectedStudent.bloodGroup}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-400 font-semibold">Admission Date</p>
                    <p className="font-bold text-slate-800">{selectedStudent.admissionDate}</p>
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <p className="text-slate-400 font-semibold">Email & Phone</p>
                    <p className="font-bold text-slate-800">{selectedStudent.email || 'N/A'} • {selectedStudent.phone || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Guardian Info */}
              <div className="space-y-3">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Guardian Credentials</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-xs text-slate-600 bg-slate-50/50 p-4 rounded-2xl border border-slate-150">
                  <div className="space-y-1">
                    <p className="text-slate-400 font-semibold">Father's Name</p>
                    <p className="font-bold text-slate-800">{selectedStudent.fatherName}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-400 font-semibold">Mother's Name</p>
                    <p className="font-bold text-slate-800">{selectedStudent.motherName || 'N/A'}</p>
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <p className="text-slate-400 font-semibold">Guardian Phone & Email</p>
                    <p className="font-bold text-slate-800">{selectedStudent.guardianPhone} • {selectedStudent.guardianEmail || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Academic Performance Sheet */}
              <div className="space-y-3">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Term Performance (Mid Term)</h5>
                <div className="border border-slate-200 rounded-xl overflow-x-auto text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wide">
                      <tr>
                        <th className="py-2 px-3">Subject</th>
                        <th className="py-2 px-3 text-center">Score</th>
                        <th className="py-2 px-3 text-right">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {selectedStudent.grades.map((grade, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30">
                          <td className="py-2 px-3 font-semibold text-slate-800">{grade.subject}</td>
                          <td className="py-2 px-3 text-center">{grade.marks} / {grade.maxMarks}</td>
                          <td className="py-2 px-3 text-right">
                            <span className={`font-extrabold px-2 py-0.5 rounded ${
                              grade.grade.startsWith('A') ? 'bg-emerald-50 text-emerald-700' :
                              grade.grade.startsWith('B') ? 'bg-indigo-50 text-indigo-700' : 'bg-rose-50 text-rose-700'
                            }`}>
                              {grade.grade}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Achievements */}
              {selectedStudent.achievements.length > 0 && (
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Achievements</h5>
                  <div className="space-y-2">
                    {selectedStudent.achievements.map((ach, idx) => (
                      <div key={idx} className="flex items-start gap-2 bg-amber-50/60 border border-amber-100 p-2.5 rounded-xl">
                        <Award className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span className="text-xs font-semibold text-amber-800">{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
