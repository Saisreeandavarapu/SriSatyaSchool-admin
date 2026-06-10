import React, { useState } from 'react';
import { 
  Calendar, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ClipboardList
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const StudentAttendance: React.FC = () => {
  const { students, studentAttendance, markStudentAttendance } = useApp();

  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [selectedClass, setSelectedClass] = useState<string>('Class 10');
  const [selectedSection, setSelectedSection] = useState<string>('A');

  const classesList = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
  const sectionsList = ['A', 'B', 'C', 'D'];

  // Filter students belonging to this class & section
  const classStudents = students.filter(s => s.class === selectedClass && s.section === selectedSection);

  // Daily statistics for this class
  const dayAttendance = studentAttendance[selectedDate] || {};
  
  const presentCount = classStudents.filter(s => dayAttendance[s.id] === 'Present').length;
  const absentCount = classStudents.filter(s => dayAttendance[s.id] === 'Absent').length;
  const lateCount = classStudents.filter(s => dayAttendance[s.id] === 'Late').length;
  const unmarkedCount = classStudents.filter(s => !dayAttendance[s.id]).length;

  const handleMarkAll = (status: 'Present' | 'Absent') => {
    classStudents.forEach(student => {
      markStudentAttendance(selectedDate, student.id, status);
    });
  };

  return (
    <div className="space-y-6 page-enter pb-8">
      
      {/* Date & Filter controls */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          {/* Date Picker */}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-500 font-medium">Select Date:</span>
            <input 
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none font-semibold text-slate-700 bg-white"
            />
          </div>

          {/* Class Filter */}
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

          {/* Section Filter */}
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

        {/* Batch actions */}
        <div className="flex gap-2">
          <button
            onClick={() => handleMarkAll('Present')}
            disabled={classStudents.length === 0}
            className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 disabled:opacity-50 text-emerald-700 rounded-xl text-xs font-semibold border border-emerald-100 transition-colors"
          >
            Mark All Present
          </button>
          <button
            onClick={() => handleMarkAll('Absent')}
            disabled={classStudents.length === 0}
            className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 disabled:opacity-50 text-rose-700 rounded-xl text-xs font-semibold border border-rose-100 transition-colors"
          >
            Mark All Absent
          </button>
        </div>
      </div>

      {/* Class Statistics row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Present</span>
            <h4 className="text-lg font-extrabold text-emerald-600">{presentCount}</h4>
          </div>
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Absent</span>
            <h4 className="text-lg font-extrabold text-rose-600">{absentCount}</h4>
          </div>
          <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
            <XCircle className="w-4 h-4" />
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Late Arrivals</span>
            <h4 className="text-lg font-extrabold text-amber-600">{lateCount}</h4>
          </div>
          <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Unmarked</span>
            <h4 className="text-lg font-extrabold text-slate-600">{unmarkedCount}</h4>
          </div>
          <div className="p-2 bg-slate-55 text-slate-600 rounded-lg">
            <ClipboardList className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Attendance Checklist Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/30 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-4 px-6">Roll & Student</th>
                <th className="py-4 px-6">Class Room</th>
                <th className="py-4 px-6">Avg Attendance</th>
                <th className="py-4 px-6">Current Status</th>
                <th className="py-4 px-6 text-right">Toggle Logs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {classStudents.length > 0 ? (
                classStudents.map((student) => {
                  const currentStatus = dayAttendance[student.id];
                  return (
                    <tr key={student.id} className="hover:bg-slate-55/30 transition-colors">
                      <td className="py-3 px-6 flex items-center gap-3">
                        <span className="font-mono text-slate-400 w-8">{student.rollNumber}</span>
                        <img 
                          src={student.photo} 
                          alt={student.firstName} 
                          className="w-8 h-8 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-slate-800">{student.firstName} {student.lastName}</p>
                          <p className="text-[9px] text-slate-400 font-semibold">{student.id}</p>
                        </div>
                      </td>
                      <td className="py-3 px-6 font-semibold">{student.class} - {student.section}</td>
                      <td className="py-3 px-6">
                        <span className={`font-bold ${
                          student.attendancePercentage >= 90 ? 'text-emerald-600' : 'text-slate-700'
                        }`}>
                          {student.attendancePercentage}%
                        </span>
                      </td>
                      <td className="py-3 px-6">
                        {currentStatus ? (
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                            currentStatus === 'Present' ? 'bg-emerald-55 text-emerald-650' :
                            currentStatus === 'Absent' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-650'
                          }`}>
                            {currentStatus}
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold text-slate-400 italic">Unmarked</span>
                        )}
                      </td>
                      <td className="py-3 px-6 text-right">
                        <div className="inline-flex rounded-xl border border-slate-200 overflow-hidden p-0.5 bg-slate-50">
                          <button
                            onClick={() => markStudentAttendance(selectedDate, student.id, 'Present')}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                              currentStatus === 'Present' 
                                ? 'bg-emerald-500 text-white shadow-sm' 
                                : 'text-slate-500 hover:bg-slate-100'
                            }`}
                          >
                            Present
                          </button>
                          <button
                            onClick={() => markStudentAttendance(selectedDate, student.id, 'Late')}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                              currentStatus === 'Late' 
                                ? 'bg-amber-500 text-white shadow-sm' 
                                : 'text-slate-500 hover:bg-slate-100'
                            }`}
                          >
                            Late
                          </button>
                          <button
                            onClick={() => markStudentAttendance(selectedDate, student.id, 'Absent')}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                              currentStatus === 'Absent' 
                                ? 'bg-rose-500 text-white shadow-sm' 
                                : 'text-slate-500 hover:bg-slate-100'
                            }`}
                          >
                            Absent
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    <p className="font-semibold text-slate-500 text-sm">No students registered in {selectedClass} - {selectedSection}</p>
                    <p className="text-xs text-slate-400 mt-1">Add students via the Admission Form first.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
