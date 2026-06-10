import React, { useState } from 'react';
import { 
  BookOpen, 
  Calendar, 
  FileText, 
  GraduationCap, 
  Clock, 
  Award,
  Sparkles,
  School
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const StudentStudiesDetails: React.FC = () => {
  const { students } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'timetable' | 'curriculum' | 'report'>('timetable');
  const [selectedClass, setSelectedClass] = useState('Class 10');
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');

  const classesList = ['Class 10', 'Class 12'];

  const timetableData: Record<string, Array<{ period: number, time: string, Mon: string, Tue: string, Wed: string, Thu: string, Fri: string }>> = {
    'Class 10': [
      { period: 1, time: '08:30 AM - 09:30 AM', Mon: 'Mathematics', Tue: 'Science', Wed: 'English', Thu: 'Mathematics', Fri: 'Science' },
      { period: 2, time: '09:30 AM - 10:30 AM', Mon: 'Science', Tue: 'Social Studies', Wed: 'Mathematics', Thu: 'Social Studies', Fri: 'English' },
      { period: 3, time: '10:45 AM - 11:45 AM', Mon: 'English', Tue: 'Mathematics', Wed: 'Science', Thu: 'English', Fri: 'Hindi' },
      { period: 4, time: '11:45 AM - 12:45 PM', Mon: 'Hindi', Tue: 'Hindi', Wed: 'Social Studies', Thu: 'Science', Fri: 'Computer Sci' },
      { period: 5, time: '01:30 PM - 02:30 PM', Mon: 'Computer Sci', Tue: 'Library/PT', Wed: 'Hindi', Thu: 'Library/PT', Fri: 'Social Studies' }
    ],
    'Class 12': [
      { period: 1, time: '08:30 AM - 09:30 AM', Mon: 'Physics', Tue: 'Chemistry', Wed: 'Mathematics', Thu: 'Physics', Fri: 'Chemistry' },
      { period: 2, time: '09:30 AM - 10:30 AM', Mon: 'Chemistry', Tue: 'Mathematics', Wed: 'Physics', Thu: 'Chemistry', Fri: 'Biology' },
      { period: 3, time: '10:45 AM - 11:45 AM', Mon: 'Mathematics', Tue: 'English', Wed: 'Chemistry', Thu: 'Mathematics', Fri: 'English' },
      { period: 4, time: '11:45 AM - 12:45 PM', Mon: 'English', Tue: 'Physics', Wed: 'Biology', Thu: 'English', Fri: 'Computer Sci' },
      { period: 5, time: '01:30 PM - 02:30 PM', Mon: 'Computer Sci', Tue: 'Biology', Wed: 'Computer Sci', Thu: 'Library/PT', Fri: 'Physics' }
    ]
  };

  const curriculumData = [
    { code: 'MATH-101', subject: 'Mathematics', teacher: 'Harish Rao (TCH001)', textbook: 'NCERT Mathematics Class 10', periodsPerWeek: 6 },
    { code: 'SCI-202', subject: 'Science & Physics', teacher: 'Meera Krishnan (TCH002)', textbook: 'NCERT Science Class 10', periodsPerWeek: 6 },
    { code: 'ENG-303', subject: 'English Communicative', teacher: 'Sujata Sen (TCH004)', textbook: 'First Flight & Footprints', periodsPerWeek: 5 },
    { code: 'SST-404', subject: 'Social Studies', teacher: 'Ramesh Patel (TCH006)', textbook: 'India and Contemporary World', periodsPerWeek: 4 },
    { code: 'COMP-505', subject: 'Computer Applications', teacher: 'Ananya Roy (TCH008)', textbook: 'Information Technology 402', periodsPerWeek: 3 }
  ];

  // Grade converter helpers
  const getGpa = (percentage: number) => {
    if (percentage >= 90) return '4.0 (A+)';
    if (percentage >= 80) return '3.5 (A)';
    if (percentage >= 70) return '3.0 (B)';
    if (percentage >= 60) return '2.5 (C)';
    return '1.5 (D)';
  };

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  // Calculate report card stats
  const totalObtainedMarks = selectedStudent?.grades.reduce((acc, g) => acc + g.marks, 0) || 0;
  const totalMaxMarks = selectedStudent?.grades.reduce((acc, g) => acc + g.maxMarks, 0) || 1;
  const finalPercentage = parseFloat(((totalObtainedMarks / totalMaxMarks) * 100).toFixed(1));

  return (
    <div className="space-y-6 page-enter pb-8">
      {/* Sub Tabs Toggle */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveSubTab('timetable')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            activeSubTab === 'timetable'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
              : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Class Timetable</span>
        </button>

        <button
          onClick={() => setActiveSubTab('curriculum')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            activeSubTab === 'curriculum'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
              : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Curriculum & Subjects</span>
        </button>

        <button
          onClick={() => setActiveSubTab('report')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            activeSubTab === 'report'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
              : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Student Report Cards</span>
        </button>
      </div>

      {/* TIMETABLE VIEW */}
      {activeSubTab === 'timetable' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Class Period Timetable</h3>
              <p className="text-xs text-slate-400">Weekly schedule of lecture sessions by classroom</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-semibold">Selected Class:</span>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-indigo-500 bg-white"
              >
                {classesList.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-slate-500 uppercase tracking-wider font-bold">
                    <th className="py-4 px-6 w-16">Period</th>
                    <th className="py-4 px-6 w-48">Timings</th>
                    <th className="py-4 px-4 text-center">Monday</th>
                    <th className="py-4 px-4 text-center">Tuesday</th>
                    <th className="py-4 px-4 text-center">Wednesday</th>
                    <th className="py-4 px-4 text-center">Thursday</th>
                    <th className="py-4 px-4 text-center">Friday</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                  {timetableData[selectedClass]?.map((row) => (
                    <tr key={row.period} className="hover:bg-slate-50/20">
                      <td className="py-4 px-6 text-indigo-600 font-extrabold text-sm">{row.period}</td>
                      <td className="py-4 px-6 text-slate-450 font-medium flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {row.time}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="bg-blue-50/70 text-blue-700 px-3 py-1 rounded-xl block border border-blue-100">
                          {row.Mon}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="bg-emerald-50/70 text-emerald-700 px-3 py-1 rounded-xl block border border-emerald-100">
                          {row.Tue}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="bg-indigo-50/70 text-indigo-700 px-3 py-1 rounded-xl block border border-indigo-100">
                          {row.Wed}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="bg-purple-50/70 text-purple-700 px-3 py-1 rounded-xl block border border-purple-100">
                          {row.Thu}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="bg-amber-50/70 text-amber-700 px-3 py-1 rounded-xl block border border-amber-100">
                          {row.Fri}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* CURRICULUM VIEW */}
      {activeSubTab === 'curriculum' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm">Course Syllabus & Textbooks</h3>
            <p className="text-xs text-slate-400">Designated learning materials, codes, and teaching supervisors for Class 10</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/30 text-slate-400 uppercase tracking-wider font-semibold">
                    <th className="py-4 px-6">Subject Code</th>
                    <th className="py-4 px-6">Subject Name</th>
                    <th className="py-4 px-6">Department Lead Teacher</th>
                    <th className="py-4 px-6">Prescribed Textbook</th>
                    <th className="py-4 px-6 text-center">Classes / Wk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {curriculumData.map((row) => (
                    <tr key={row.code} className="hover:bg-slate-50/50">
                      <td className="py-4 px-6 font-bold font-mono text-indigo-600">{row.code}</td>
                      <td className="py-4 px-6 font-semibold text-slate-800">{row.subject}</td>
                      <td className="py-4 px-6 flex items-center gap-1.5 mt-2.5">
                        <GraduationCap className="w-3.8 h-3.8 text-indigo-500" />
                        <span>{row.teacher}</span>
                      </td>
                      <td className="py-4 px-6 text-slate-500 font-semibold italic">{row.textbook}</td>
                      <td className="py-4 px-6 text-center font-bold text-slate-850">{row.periodsPerWeek} Sessions</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* REPORT CARD VIEW */}
      {activeSubTab === 'report' && (
        <div className="space-y-5">
          {/* Student Selector header */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Academic Report Card Terminal</h3>
              <p className="text-xs text-slate-400">View and print student performance records</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-semibold">Select Student:</span>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="px-2.5 py-1.8 border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-indigo-500 bg-white"
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.firstName} {s.lastName} ({s.class})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedStudent ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 md:p-8 space-y-6">
              
              {/* Official Report Card Title */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-650 text-white rounded-2xl">
                    <School className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800 leading-none">Sri Satya Education Board</h2>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5 tracking-wider">Mid-Term Transcript (2026)</span>
                  </div>
                </div>
                <div className="text-center md:text-right">
                  <span className="bg-indigo-50 text-indigo-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase border border-indigo-150">
                    Official Grade Card
                  </span>
                </div>
              </div>

              {/* Student Demographics grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs bg-slate-50/50 p-4 border border-slate-150 rounded-2xl">
                <div>
                  <span className="text-slate-400 font-bold block uppercase text-[9px]">Student Name</span>
                  <span className="font-bold text-slate-800">{selectedStudent.firstName} {selectedStudent.lastName}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block uppercase text-[9px]">Student ID</span>
                  <span className="font-bold text-slate-800 font-mono">{selectedStudent.id}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block uppercase text-[9px]">Grade Level</span>
                  <span className="font-bold text-slate-800">{selectedStudent.class} - {selectedStudent.section}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block uppercase text-[9px]">Roll Number</span>
                  <span className="font-bold text-slate-800 font-mono">{selectedStudent.rollNumber}</span>
                </div>
              </div>

              {/* Marks list */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-250 text-slate-450 uppercase font-bold tracking-wide">
                      <th className="py-2.5">Syllabus Subject</th>
                      <th className="py-2.5 text-center">Max Marks</th>
                      <th className="py-2.5 text-center">Marks Obtained</th>
                      <th className="py-2.5 text-right">Performance Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {selectedStudent.grades.map((grade, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/30">
                        <td className="py-3 font-semibold text-slate-800">{grade.subject}</td>
                        <td className="py-3 text-center text-slate-500 font-mono">100</td>
                        <td className="py-3 text-center font-bold text-slate-850 font-mono">{grade.marks}</td>
                        <td className="py-3 text-right">
                          <span className={`font-extrabold px-2 py-0.5 rounded ${
                            grade.grade.startsWith('A') ? 'bg-emerald-50 text-emerald-700' :
                            grade.grade.startsWith('B') ? 'bg-indigo-50 text-indigo-700' : 'bg-rose-50 text-rose-750'
                          }`}>
                            {grade.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary Grade Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-200 pt-6">
                <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Final Percentage</span>
                    <h4 className="text-xl font-extrabold text-slate-850">{finalPercentage}%</h4>
                  </div>
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Cumulative GPA</span>
                    <h4 className="text-xl font-extrabold text-emerald-600">{getGpa(finalPercentage)}</h4>
                  </div>
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <Award className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Status & Rank</span>
                    <h4 className="text-xl font-extrabold text-slate-850">Passed</h4>
                  </div>
                  <div className="p-2 bg-slate-55 text-slate-600 rounded-lg">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Teacher Remarks & achievements */}
              <div className="border-t border-slate-150 pt-6 space-y-4">
                <div className="space-y-1 text-xs">
                  <h4 className="font-bold text-slate-500 uppercase tracking-wide">Academic Remarks</h4>
                  <p className="text-slate-650 leading-relaxed italic bg-indigo-50/30 p-3.5 border border-indigo-100 rounded-xl">
                    {finalPercentage >= 85 
                      ? 'Exceptional academic aptitude demonstrated throughout this semester. Continues to show advanced problem-solving capabilities.'
                      : 'Satisfactory progress. Shows strong performance, but would benefit from extra attention to analytical science coursework details.'}
                  </p>
                </div>
              </div>

            </div>
          ) : (
            <div className="py-12 text-center text-slate-450 bg-white rounded-2xl border border-slate-200">
              <p className="font-semibold text-slate-500 text-sm">No student database record found.</p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
