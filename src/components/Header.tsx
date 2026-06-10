import React, { useState, useEffect } from 'react';
import {
  Menu,
  Search,
  Bell,
  Calendar,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HeaderProps {
  activeTab: string;
  setSidebarOpen: (open: boolean) => void;
  onSearch?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setSidebarOpen,
  onSearch
}) => {
  const { notices } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      setCurrentTime(new Date().toLocaleDateString('en-US', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard Overview';
      case 'admission': return 'Student Admission Form';
      case 'students': return 'Student Directory';
      case 'teachers': return 'Teacher Directory';
      case 'student-attendance': return 'Student Attendance Logs';
      case 'teacher-attendance': return 'Teacher Attendance Logs';
      case 'fees': return 'Fees & Invoice Management';
      case 'studies': return 'Studies & Academics';
      default: return 'Admin Dashboard';
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      {/* Left side: Hamburger and Title */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-base sm:text-xl font-bold text-slate-800 tracking-tight leading-none mb-1">
            {getPageTitle()}
          </h2>
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Sri Satya Education Portal</span>
          </div>
        </div>
      </div>

      {/* Right side: Search, Time, Notifications, Profile */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Clock */}
        <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-600 text-xs font-medium">
          <Calendar className="w-3.8 h-3.8 text-indigo-500" />
          <span>{currentTime}</span>
        </div>

        {/* Search */}
        {onSearch && (
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Quick search..."
              onChange={(e) => onSearch(e.target.value)}
              className="w-48 xl:w-64 pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
            />
            <Search className="w-3.8 h-3.8 text-slate-400 absolute left-3 top-2.5" />
          </div>
        )}

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all duration-200 relative"
          >
            <Bell className="w-5 h-5" />
            {notices.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white flex items-center justify-between">
                  <h3 className="font-semibold text-sm">School Notices</h3>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-medium">
                    {notices.length} Active
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                  {notices.map((notice) => (
                    <div key={notice.id} className="p-4 hover:bg-slate-50 transition-colors">
                      <div className="flex justify-between items-start mb-1">
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${notice.category === 'Urgent' ? 'bg-rose-50 text-rose-600' :
                          notice.category === 'Academic' ? 'bg-indigo-50 text-indigo-600' :
                            notice.category === 'Holiday' ? 'bg-amber-50 text-amber-600' :
                              'bg-emerald-50 text-emerald-600'
                          }`}>
                          {notice.category}
                        </span>
                        <span className="text-[10px] text-slate-400">{notice.date}</span>
                      </div>
                      <h4 className="font-semibold text-xs text-slate-800 mb-1 leading-snug">{notice.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2">{notice.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Avatar */}
        <div className="flex items-center gap-1.5 sm:gap-2 border-l border-slate-200 pl-2 sm:pl-4">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden bg-slate-100">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden xl:block text-left">
            <p className="text-xs font-semibold text-slate-800 leading-none">Prof. S. R. Murthy</p>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Principal Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};
