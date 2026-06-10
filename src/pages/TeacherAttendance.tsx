import React, { useState } from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Sparkles,
  UserCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const TeacherAttendance: React.FC = () => {
  const { teachers, teacherAttendance, markTeacherAttendance } = useApp();

  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const dayAttendance = teacherAttendance[selectedDate] || {};

  // Calculate day metrics
  const presentCount = teachers.filter(t => dayAttendance[t.id] === 'Present').length;
  const absentCount = teachers.filter(t => dayAttendance[t.id] === 'Absent').length;
  const leaveCount = teachers.filter(t => dayAttendance[t.id] === 'On Leave').length;
  const unmarkedCount = teachers.filter(t => !dayAttendance[t.id]).length;

  const handleMarkAllPresent = () => {
    teachers.forEach(teacher => {
      markTeacherAttendance(selectedDate, teacher.id, 'Present');
    });
  };

  return (
    <div className="space-y-6 page-enter pb-8">
      
      {/* Controls */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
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

        <button
          onClick={handleMarkAllPresent}
          disabled={teachers.length === 0}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-650/10 transition-colors"
        >
          Mark All Faculty Present
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Faculty Present</span>
            <h4 className="text-lg font-extrabold text-emerald-600">{presentCount}</h4>
          </div>
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Faculty Absent</span>
            <h4 className="text-lg font-extrabold text-rose-600">{absentCount}</h4>
          </div>
          <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
            <XCircle className="w-4 h-4" />
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">On Leave</span>
            <h4 className="text-lg font-extrabold text-amber-600">{leaveCount}</h4>
          </div>
          <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Unmarked Faculty</span>
            <h4 className="text-lg font-extrabold text-slate-600">{unmarkedCount}</h4>
          </div>
          <div className="p-2 bg-slate-55 text-slate-600 rounded-lg">
            <UserCheck className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Teachers Attendance checklist */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/30 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-4 px-6">Faculty Member</th>
                <th className="py-4 px-6">Department</th>
                <th className="py-4 px-6">Overall Attendance Rate</th>
                <th className="py-4 px-6">Today's Status</th>
                <th className="py-4 px-6 text-right">Log Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {teachers.length > 0 ? (
                teachers.map((teacher) => {
                  const currentStatus = dayAttendance[teacher.id];
                  return (
                    <tr key={teacher.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="py-3 px-6 flex items-center gap-3">
                        <img 
                          src={teacher.photo} 
                          alt={teacher.firstName} 
                          className="w-8 h-8 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-slate-800">{teacher.firstName} {teacher.lastName}</p>
                          <p className="text-[9px] text-slate-400 font-semibold">{teacher.id}</p>
                        </div>
                      </td>
                      <td className="py-3 px-6 font-semibold">{teacher.subject}</td>
                      <td className="py-3 px-6">
                        <span className={`font-bold ${
                          teacher.attendancePercentage >= 95 ? 'text-emerald-600' : 'text-slate-700'
                        }`}>
                          {teacher.attendancePercentage}%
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
                            onClick={() => markTeacherAttendance(selectedDate, teacher.id, 'Present')}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                              currentStatus === 'Present' 
                                ? 'bg-emerald-500 text-white shadow-sm' 
                                : 'text-slate-500 hover:bg-slate-100'
                            }`}
                          >
                            Present
                          </button>
                          <button
                            onClick={() => markTeacherAttendance(selectedDate, teacher.id, 'On Leave')}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                              currentStatus === 'On Leave' 
                                ? 'bg-amber-500 text-white shadow-sm' 
                                : 'text-slate-500 hover:bg-slate-100'
                            }`}
                          >
                            On Leave
                          </button>
                          <button
                            onClick={() => markTeacherAttendance(selectedDate, teacher.id, 'Absent')}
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
                    <p className="font-semibold text-slate-500 text-sm">No faculty members registered.</p>
                    <p className="text-xs text-slate-400 mt-1">Please add teachers first.</p>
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
