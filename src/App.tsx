import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardOverview } from './pages/DashboardOverview';
import { StudentAdmissionForm } from './pages/StudentAdmissionForm';
import { StudentDetails } from './pages/StudentDetails';
import { TeacherDetails } from './pages/TeacherDetails';
import { StudentAttendance } from './pages/StudentAttendance';
import { TeacherAttendance } from './pages/TeacherAttendance';
import { StudentFeesDetails } from './pages/StudentFeesDetails';
import { StudentStudiesDetails } from './pages/StudentStudiesDetails';

function DashboardLayout() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview setActiveTab={setActiveTab} />;
      case 'admission':
        return <StudentAdmissionForm />;
      case 'students':
        return <StudentDetails />;
      case 'teachers':
        return <TeacherDetails />;
      case 'student-attendance':
        return <StudentAttendance />;
      case 'teacher-attendance':
        return <TeacherAttendance />;
      case 'fees':
        return <StudentFeesDetails />;
      case 'studies':
        return <StudentStudiesDetails />;
      default:
        return <DashboardOverview setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          activeTab={activeTab} 
          setSidebarOpen={setSidebarOpen} 
          onSearch={(query) => console.log('Global search query:', query)}
        />
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <DashboardLayout />
    </AppProvider>
  );
}

export default App;

