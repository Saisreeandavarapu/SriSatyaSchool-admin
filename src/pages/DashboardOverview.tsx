import React from 'react';
import { 
  Users, 
  GraduationCap, 
  CalendarCheck, 
  DollarSign, 
  Plus, 
  TrendingUp, 
  Calendar, 
  ArrowRight,
  ClipboardList
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar,
  Cell
} from 'recharts';
import { useApp } from '../context/AppContext';

interface DashboardOverviewProps {
  setActiveTab: (tab: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ setActiveTab }) => {
  const { students, teachers, transactions, notices } = useApp();

  // Statistics calculation
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  
  // Calculate average attendance percentage
  const avgAttendance = totalStudents > 0 
    ? (students.reduce((acc, curr) => acc + curr.attendancePercentage, 0) / totalStudents).toFixed(1)
    : '0';

  // Calculate total outstanding and collected fees
  const totalCollectedFees = transactions
    .filter(t => t.status === 'Paid')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalFeesExpected = students.reduce((acc, curr) => acc + curr.feesTotal, 0);
  const outstandingFees = totalFeesExpected - students.reduce((acc, curr) => acc + curr.feesPaid, 0);

  // Mock data for charts
  const feeHistoryData = [
    { name: 'Jan', collected: 45000, outstanding: 15000 },
    { name: 'Feb', collected: 52000, outstanding: 18000 },
    { name: 'Mar', collected: 61000, outstanding: 12000 },
    { name: 'Apr', collected: 78000, outstanding: 10000 },
    { name: 'May', collected: 95000, outstanding: 8000 },
    { name: 'Jun', collected: totalCollectedFees, outstanding: outstandingFees },
  ];

  const attendanceChartData = [
    { name: 'Mon', Student: 94, Teacher: 98 },
    { name: 'Tue', Student: 96, Teacher: 100 },
    { name: 'Wed', Student: 92, Teacher: 96 },
    { name: 'Thu', Student: 95, Teacher: 98 },
    { name: 'Fri', Student: 97, Teacher: 100 },
  ];

  const statCards = [
    {
      title: 'Total Students',
      value: totalStudents,
      change: '+12% from last term',
      icon: Users,
      color: 'from-blue-500 to-indigo-600',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Teachers',
      value: totalTeachers,
      change: 'Active staff members',
      icon: GraduationCap,
      color: 'from-purple-500 to-violet-600',
      textColor: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Avg. Attendance',
      value: `${avgAttendance}%`,
      change: 'Daily student average',
      icon: CalendarCheck,
      color: 'from-emerald-500 to-teal-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      title: 'Outstanding Fees',
      value: `₹${outstandingFees.toLocaleString('en-IN')}`,
      change: `Collected: ₹${totalCollectedFees.toLocaleString('en-IN')}`,
      icon: DollarSign,
      color: 'from-rose-500 to-pink-600',
      textColor: 'text-rose-600',
      bgColor: 'bg-rose-50'
    }
  ];

  return (
    <div className="space-y-6 page-enter">
      {/* Welcome Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 p-6 rounded-3xl text-white shadow-xl">
        <div>
          <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-1">Welcome back, Principal Murthy!</h3>
          <p className="text-sm text-indigo-200">Here is what is happening in Sri Satya School today.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab('admission')}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            <span>New Admission</span>
          </button>
          <button 
            onClick={() => setActiveTab('student-attendance')}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition-all duration-200"
          >
            <ClipboardList className="w-4 h-4" />
            <span>Mark Attendance</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow duration-200">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.title}</span>
                <h4 className="text-2xl font-extrabold text-slate-800 tracking-tight">{stat.value}</h4>
                <span className="text-xs text-slate-500 block mt-1">{stat.change}</span>
              </div>
              <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-md`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fees Revenue Flow */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base">Fees Collection Analytics</h3>
              <p className="text-xs text-slate-400">Monthly breakdown of collected vs. outstanding fees</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+18.4% Revenue</span>
            </div>
          </div>
          <div className="w-full h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={feeHistoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOutstanding" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold', fontSize: '12px', color: '#1e293b' }}
                />
                <Area type="monotone" dataKey="collected" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCollected)" name="Collected (₹)" />
                <Area type="monotone" dataKey="outstanding" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorOutstanding)" name="Outstanding (₹)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Attendance Bar Chart */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col">
          <div className="mb-4">
            <h3 className="font-bold text-slate-800 text-base">Weekly Attendance Trends</h3>
            <p className="text-xs text-slate-400">Comparing student vs. teacher weekly average (%)</p>
          </div>
          <div className="w-full h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceChartData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[80, 100]} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0' }}
                  labelStyle={{ fontWeight: 'bold', fontSize: '12px', color: '#1e293b' }}
                />
                <Bar dataKey="Student" fill="#6366f1" radius={[4, 4, 0, 0]} name="Students (%)">
                  {attendanceChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill="#6366f1" />
                  ))}
                </Bar>
                <Bar dataKey="Teacher" fill="#10b981" radius={[4, 4, 0, 0]} name="Teachers (%)">
                  {attendanceChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill="#10b981" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid Bottom: Recent Admissions and Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Admissions (Takes 2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base">Recent Student Admissions</h3>
              <p className="text-xs text-slate-400">Newly registered students for this term</p>
            </div>
            <button 
              onClick={() => setActiveTab('students')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 hover:underline transition-all"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4">Roll Number</th>
                  <th className="py-3 px-4">Date Added</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {students.slice(0, 4).map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-4 flex items-center gap-3">
                      <img 
                        src={student.photo} 
                        alt={student.firstName} 
                        className="w-8 h-8 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-slate-800">{student.firstName} {student.lastName}</p>
                        <p className="text-[10px] text-slate-400">{student.id}</p>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">{student.class} - {student.section}</td>
                    <td className="py-3.5 px-4 font-mono">{student.rollNumber}</td>
                    <td className="py-3.5 px-4">{student.admissionDate}</td>
                    <td className="py-3.5 px-4">
                      <span className="bg-emerald-50 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Notice Board */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base">School Board</h3>
              <p className="text-xs text-slate-400">Notice updates and reminders</p>
            </div>
            <div className="p-2 text-indigo-600 bg-indigo-50 rounded-xl">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-4 overflow-y-auto flex-1 max-h-80">
            {notices.map((notice) => (
              <div 
                key={notice.id} 
                className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl hover:border-slate-200 transition-colors"
              >
                <div className="flex justify-between items-start mb-1.5">
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                    notice.category === 'Urgent' ? 'bg-rose-100 text-rose-700' :
                    notice.category === 'Academic' ? 'bg-indigo-100 text-indigo-700' :
                    notice.category === 'Holiday' ? 'bg-amber-100 text-amber-700' :
                    'bg-emerald-100 text-emerald-700'
                  }`}>
                    {notice.category}
                  </span>
                  <span className="text-[9px] text-slate-400 font-medium">{notice.date}</span>
                </div>
                <h4 className="font-bold text-xs text-slate-800 leading-tight mb-1">{notice.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-1.5">{notice.content}</p>
                <span className="text-[9px] text-slate-400 font-semibold uppercase">Posted by: {notice.postedBy}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
