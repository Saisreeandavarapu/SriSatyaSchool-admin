import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Interfaces ---

export interface Grade {
  subject: string;
  exam: string;
  marks: number;
  maxMarks: number;
  grade: string;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  rollNumber: string;
  class: string;
  section: string;
  dob: string;
  gender: string;
  email: string;
  phone: string;
  bloodGroup: string;
  admissionDate: string;
  admissionNo: string;
  fatherName: string;
  motherName: string;
  guardianPhone: string;
  guardianEmail: string;
  status: 'Active' | 'Inactive';
  feesPaid: number;
  feesTotal: number;
  photo: string;
  grades: Grade[];
  attendancePercentage: number;
  achievements: string[];
}

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
  subject: string;
  classTeacherOf: string;
  joinDate: string;
  status: 'Active' | 'On Leave';
  photo: string;
  qualification: string;
  attendancePercentage: number;
}

export interface FeeTransaction {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  paymentDate: string;
  paymentMethod: 'Cash' | 'Card' | 'Bank Transfer' | 'UPI';
  status: 'Paid' | 'Pending' | 'Failed';
  feeType: 'Tuition Fee' | 'Library Fee' | 'Exam Fee' | 'Transport Fee';
  invoiceNumber: string;
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: 'Academic' | 'Event' | 'Holiday' | 'Urgent';
  content: string;
  postedBy: string;
}

export interface AttendanceRecord {
  [date: string]: {
    [id: string]: 'Present' | 'Absent' | 'Late' | 'On Leave';
  };
}

interface AppContextType {
  students: Student[];
  teachers: Teacher[];
  transactions: FeeTransaction[];
  notices: Notice[];
  studentAttendance: AttendanceRecord;
  teacherAttendance: AttendanceRecord;
  addStudent: (student: Omit<Student, 'id' | 'admissionNo' | 'grades' | 'attendancePercentage' | 'achievements'>) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;
  addTeacher: (teacher: Omit<Teacher, 'id' | 'attendancePercentage'>) => void;
  updateTeacher: (teacher: Teacher) => void;
  deleteTeacher: (id: string) => void;
  markStudentAttendance: (date: string, studentId: string, status: 'Present' | 'Absent' | 'Late') => void;
  markTeacherAttendance: (date: string, teacherId: string, status: 'Present' | 'Absent' | 'On Leave') => void;
  collectFees: (studentId: string, amount: number, feeType: FeeTransaction['feeType'], paymentMethod: FeeTransaction['paymentMethod']) => void;
  addNotice: (notice: Omit<Notice, 'id' | 'date'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// --- Initial Mock Data ---

const initialStudents: Student[] = [
  {
    id: 'STU001',
    firstName: 'Aarav',
    lastName: 'Sharma',
    rollNumber: '10A01',
    class: 'Class 10',
    section: 'A',
    dob: '2011-04-12',
    gender: 'Male',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    bloodGroup: 'O+',
    admissionDate: '2021-06-15',
    admissionNo: 'ADM20218940',
    fatherName: 'Rajesh Sharma',
    motherName: 'Sunita Sharma',
    guardianPhone: '+91 98765 43211',
    guardianEmail: 'rajesh.sharma@example.com',
    status: 'Active',
    feesPaid: 45000,
    feesTotal: 60000,
    photo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80',
    attendancePercentage: 92.5,
    achievements: ['First Place in Inter-School Science Fair', 'Math Olympiad Gold Medalist'],
    grades: [
      { subject: 'Mathematics', exam: 'Mid Term', marks: 92, maxMarks: 100, grade: 'A+' },
      { subject: 'Science', exam: 'Mid Term', marks: 88, maxMarks: 100, grade: 'A' },
      { subject: 'English', exam: 'Mid Term', marks: 85, maxMarks: 100, grade: 'A' },
      { subject: 'Social Studies', exam: 'Mid Term', marks: 90, maxMarks: 100, grade: 'A+' },
      { subject: 'Hindi', exam: 'Mid Term', marks: 82, maxMarks: 100, grade: 'B+' }
    ]
  },
  {
    id: 'STU002',
    firstName: 'Ananya',
    lastName: 'Iyer',
    rollNumber: '10A02',
    class: 'Class 10',
    section: 'A',
    dob: '2011-08-22',
    gender: 'Female',
    email: 'ananya.iyer@example.com',
    phone: '+91 98123 45678',
    bloodGroup: 'A+',
    admissionDate: '2021-06-18',
    admissionNo: 'ADM20219803',
    fatherName: 'Venkat Iyer',
    motherName: 'Lakshmi Iyer',
    guardianPhone: '+91 98123 45679',
    guardianEmail: 'venkat.iyer@example.com',
    status: 'Active',
    feesPaid: 60000,
    feesTotal: 60000,
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    attendancePercentage: 96.8,
    achievements: ['Creative Writing Contest Runner-up', 'Debate Club Captain'],
    grades: [
      { subject: 'Mathematics', exam: 'Mid Term', marks: 95, maxMarks: 100, grade: 'A+' },
      { subject: 'Science', exam: 'Mid Term', marks: 94, maxMarks: 100, grade: 'A+' },
      { subject: 'English', exam: 'Mid Term', marks: 98, maxMarks: 100, grade: 'A+' },
      { subject: 'Social Studies', exam: 'Mid Term', marks: 91, maxMarks: 100, grade: 'A+' },
      { subject: 'Hindi', exam: 'Mid Term', marks: 89, maxMarks: 100, grade: 'A' }
    ]
  },
  {
    id: 'STU003',
    firstName: 'Vihaan',
    lastName: 'Patel',
    rollNumber: '10B01',
    class: 'Class 10',
    section: 'B',
    dob: '2011-11-05',
    gender: 'Male',
    email: 'vihaan.patel@example.com',
    phone: '+91 97654 32109',
    bloodGroup: 'B+',
    admissionDate: '2021-07-02',
    admissionNo: 'ADM20213890',
    fatherName: 'Amit Patel',
    motherName: 'Meera Patel',
    guardianPhone: '+91 97654 32100',
    guardianEmail: 'amit.patel@example.com',
    status: 'Active',
    feesPaid: 30000,
    feesTotal: 60000,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    attendancePercentage: 88.2,
    achievements: ['School Cricket Team Captain', 'Best Athlete of the Year'],
    grades: [
      { subject: 'Mathematics', exam: 'Mid Term', marks: 72, maxMarks: 100, grade: 'B' },
      { subject: 'Science', exam: 'Mid Term', marks: 78, maxMarks: 100, grade: 'B+' },
      { subject: 'English', exam: 'Mid Term', marks: 80, maxMarks: 100, grade: 'A' },
      { subject: 'Social Studies', exam: 'Mid Term', marks: 75, maxMarks: 100, grade: 'B+' },
      { subject: 'Hindi', exam: 'Mid Term', marks: 70, maxMarks: 100, grade: 'B' }
    ]
  },
  {
    id: 'STU004',
    firstName: 'Sai',
    lastName: 'Ram',
    rollNumber: '12A01',
    class: 'Class 12',
    section: 'A',
    dob: '2009-02-14',
    gender: 'Male',
    email: 'sai.ram@example.com',
    phone: '+91 95555 44433',
    bloodGroup: 'O+',
    admissionDate: '2019-06-10',
    admissionNo: 'ADM20191244',
    fatherName: 'Satya Ram',
    motherName: 'Parvati Ram',
    guardianPhone: '+91 95555 44434',
    guardianEmail: 'satya.ram@example.com',
    status: 'Active',
    feesPaid: 75000,
    feesTotal: 75000,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    attendancePercentage: 98.1,
    achievements: ['National Merit Scholar', 'Chess Club Champion'],
    grades: [
      { subject: 'Physics', exam: 'Mid Term', marks: 96, maxMarks: 100, grade: 'A+' },
      { subject: 'Chemistry', exam: 'Mid Term', marks: 94, maxMarks: 100, grade: 'A+' },
      { subject: 'Mathematics', exam: 'Mid Term', marks: 100, maxMarks: 100, grade: 'A+' },
      { subject: 'English', exam: 'Mid Term', marks: 92, maxMarks: 100, grade: 'A+' },
      { subject: 'Computer Science', exam: 'Mid Term', marks: 98, maxMarks: 100, grade: 'A+' }
    ]
  },
  {
    id: 'STU005',
    firstName: 'Diya',
    lastName: 'Nair',
    rollNumber: '12A02',
    class: 'Class 12',
    section: 'A',
    dob: '2009-09-30',
    gender: 'Female',
    email: 'diya.nair@example.com',
    phone: '+91 94444 33322',
    bloodGroup: 'AB+',
    admissionDate: '2019-06-12',
    admissionNo: 'ADM20195562',
    fatherName: 'Mohan Nair',
    motherName: 'Geetha Nair',
    guardianPhone: '+91 94444 33323',
    guardianEmail: 'mohan.nair@example.com',
    status: 'Active',
    feesPaid: 50000,
    feesTotal: 75000,
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    attendancePercentage: 94.0,
    achievements: ['Classical Dance Competition Champion', 'Fine Arts Club Leader'],
    grades: [
      { subject: 'Physics', exam: 'Mid Term', marks: 88, maxMarks: 100, grade: 'A' },
      { subject: 'Chemistry', exam: 'Mid Term', marks: 85, maxMarks: 100, grade: 'A' },
      { subject: 'Mathematics', exam: 'Mid Term', marks: 89, maxMarks: 100, grade: 'A' },
      { subject: 'English', exam: 'Mid Term', marks: 95, maxMarks: 100, grade: 'A+' },
      { subject: 'Biology', exam: 'Mid Term', marks: 91, maxMarks: 100, grade: 'A+' }
    ]
  }
];

const initialTeachers: Teacher[] = [
  {
    id: 'TCH001',
    firstName: 'Harish',
    lastName: 'Rao',
    email: 'harish.rao@srisatya.edu.in',
    phone: '+91 91111 22222',
    gender: 'Male',
    subject: 'Mathematics',
    classTeacherOf: 'Class 10-A',
    joinDate: '2015-06-01',
    status: 'Active',
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    qualification: 'M.Sc. Mathematics, B.Ed. (12 years exp.)',
    attendancePercentage: 97.4
  },
  {
    id: 'TCH002',
    firstName: 'Meera',
    lastName: 'Krishnan',
    email: 'meera.k@srisatya.edu.in',
    phone: '+91 92222 33333',
    gender: 'Female',
    subject: 'Science',
    classTeacherOf: 'Class 10-B',
    joinDate: '2017-08-15',
    status: 'Active',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    qualification: 'M.Sc. Physics, M.Ed. (9 years exp.)',
    attendancePercentage: 95.8
  },
  {
    id: 'TCH003',
    firstName: 'Anil',
    lastName: 'Deshmukh',
    email: 'anil.deshmukh@srisatya.edu.in',
    phone: '+91 93333 44444',
    gender: 'Male',
    subject: 'Physics',
    classTeacherOf: 'Class 12-A',
    joinDate: '2012-05-10',
    status: 'Active',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    qualification: 'Ph.D. in Physics, CSIR NET (15 years exp.)',
    attendancePercentage: 98.2
  },
  {
    id: 'TCH004',
    firstName: 'Sujata',
    lastName: 'Sen',
    email: 'sujata.sen@srisatya.edu.in',
    phone: '+91 94444 55555',
    gender: 'Female',
    subject: 'English',
    classTeacherOf: 'None',
    joinDate: '2019-10-01',
    status: 'On Leave',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    qualification: 'M.A. English Literature, B.Ed. (6 years exp.)',
    attendancePercentage: 91.5
  }
];

const initialTransactions: FeeTransaction[] = [
  {
    id: 'TXN1001',
    studentId: 'STU001',
    studentName: 'Aarav Sharma',
    amount: 15000,
    paymentDate: '2026-06-05',
    paymentMethod: 'UPI',
    status: 'Paid',
    feeType: 'Tuition Fee',
    invoiceNumber: 'INV-2026-089'
  },
  {
    id: 'TXN1002',
    studentId: 'STU002',
    studentName: 'Ananya Iyer',
    amount: 30000,
    paymentDate: '2026-06-04',
    paymentMethod: 'Bank Transfer',
    status: 'Paid',
    feeType: 'Tuition Fee',
    invoiceNumber: 'INV-2026-085'
  },
  {
    id: 'TXN1003',
    studentId: 'STU003',
    studentName: 'Vihaan Patel',
    amount: 10000,
    paymentDate: '2026-05-28',
    paymentMethod: 'Cash',
    status: 'Paid',
    feeType: 'Tuition Fee',
    invoiceNumber: 'INV-2026-074'
  },
  {
    id: 'TXN1004',
    studentId: 'STU004',
    studentName: 'Sai Ram',
    amount: 35000,
    paymentDate: '2026-06-08',
    paymentMethod: 'Card',
    status: 'Paid',
    feeType: 'Tuition Fee',
    invoiceNumber: 'INV-2026-092'
  },
  {
    id: 'TXN1005',
    studentId: 'STU005',
    studentName: 'Diya Nair',
    amount: 25000,
    paymentDate: '2026-06-02',
    paymentMethod: 'UPI',
    status: 'Paid',
    feeType: 'Tuition Fee',
    invoiceNumber: 'INV-2026-081'
  }
];

const initialNotices: Notice[] = [
  {
    id: 'N001',
    title: 'Mid Term Exams Timetable Released',
    date: '2026-06-08',
    category: 'Academic',
    content: 'The Mid Term exams will commence from 22nd June 2026. Please check the Studies/Academics tab for the detailed schedule. Ensure that all library books are returned beforehand.',
    postedBy: 'Admin Office'
  },
  {
    id: 'N002',
    title: 'Annual Sports Meet 2026',
    date: '2026-06-05',
    category: 'Event',
    content: 'Registrations are now open for the Annual Sports Meet. Events include Track and Field, Cricket, Chess, and Badminton. Register with the physical training instructors by 15th June.',
    postedBy: 'Sports Club'
  },
  {
    id: 'N003',
    title: 'School Fee Payment Deadline Extended',
    date: '2026-06-01',
    category: 'Urgent',
    content: 'The final date for submission of the first semester fees has been extended to 20th June 2026. Late fees will apply past this date.',
    postedBy: 'Finance Dept.'
  }
];

const initialStudentAttendance: AttendanceRecord = {
  '2026-06-10': {
    'STU001': 'Present',
    'STU002': 'Present',
    'STU003': 'Absent',
    'STU004': 'Present',
    'STU005': 'Present'
  },
  '2026-06-09': {
    'STU001': 'Present',
    'STU002': 'Present',
    'STU003': 'Present',
    'STU004': 'Present',
    'STU005': 'Present'
  },
  '2026-06-08': {
    'STU001': 'Late',
    'STU002': 'Present',
    'STU003': 'Present',
    'STU004': 'Present',
    'STU005': 'Absent'
  }
};

const initialTeacherAttendance: AttendanceRecord = {
  '2026-06-10': {
    'TCH001': 'Present',
    'TCH002': 'Present',
    'TCH003': 'Present',
    'TCH004': 'On Leave'
  },
  '2026-06-09': {
    'TCH001': 'Present',
    'TCH002': 'Present',
    'TCH003': 'Present',
    'TCH004': 'Absent'
  }
};

// --- Context Provider ---

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('school_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem('school_teachers');
    return saved ? JSON.parse(saved) : initialTeachers;
  });

  const [transactions, setTransactions] = useState<FeeTransaction[]>(() => {
    const saved = localStorage.getItem('school_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [notices, setNotices] = useState<Notice[]>(() => {
    const saved = localStorage.getItem('school_notices');
    return saved ? JSON.parse(saved) : initialNotices;
  });

  const [studentAttendance, setStudentAttendance] = useState<AttendanceRecord>(() => {
    const saved = localStorage.getItem('school_student_attendance');
    return saved ? JSON.parse(saved) : initialStudentAttendance;
  });

  const [teacherAttendance, setTeacherAttendance] = useState<AttendanceRecord>(() => {
    const saved = localStorage.getItem('school_teacher_attendance');
    return saved ? JSON.parse(saved) : initialTeacherAttendance;
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('school_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('school_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('school_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('school_notices', JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem('school_student_attendance', JSON.stringify(studentAttendance));
  }, [studentAttendance]);

  useEffect(() => {
    localStorage.setItem('school_teacher_attendance', JSON.stringify(teacherAttendance));
  }, [teacherAttendance]);

  // Methods
  const addStudent = (studentData: Omit<Student, 'id' | 'admissionNo' | 'grades' | 'attendancePercentage' | 'achievements'>) => {
    const randomId = `STU${Math.floor(100 + Math.random() * 900)}`;
    const randomAdm = `ADM2026${Math.floor(1000 + Math.random() * 9000)}`;
    
    // Add default grades list
    const defaultGrades: Grade[] = [
      { subject: 'Mathematics', exam: 'Mid Term', marks: 0, maxMarks: 100, grade: '-' },
      { subject: 'Science', exam: 'Mid Term', marks: 0, maxMarks: 100, grade: '-' },
      { subject: 'English', exam: 'Mid Term', marks: 0, maxMarks: 100, grade: '-' }
    ];

    const newStudent: Student = {
      ...studentData,
      id: randomId,
      admissionNo: randomAdm,
      grades: defaultGrades,
      attendancePercentage: 100.0,
      achievements: [],
      photo: studentData.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
    };

    setStudents(prev => [newStudent, ...prev]);
  };

  const updateStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const addTeacher = (teacherData: Omit<Teacher, 'id' | 'attendancePercentage'>) => {
    const randomId = `TCH${Math.floor(100 + Math.random() * 900)}`;
    const newTeacher: Teacher = {
      ...teacherData,
      id: randomId,
      attendancePercentage: 100.0,
      photo: teacherData.photo || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
    };

    setTeachers(prev => [newTeacher, ...prev]);
  };

  const updateTeacher = (updatedTeacher: Teacher) => {
    setTeachers(prev => prev.map(t => t.id === updatedTeacher.id ? updatedTeacher : t));
  };

  const deleteTeacher = (id: string) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
  };

  const markStudentAttendance = (date: string, studentId: string, status: 'Present' | 'Absent' | 'Late') => {
    setStudentAttendance(prev => {
      const dayRecord = prev[date] || {};
      const newRecord = {
        ...prev,
        [date]: {
          ...dayRecord,
          [studentId]: status
        }
      };

      // Recalculate student attendance percentage
      setTimeout(() => {
        setStudents(currentStudents => {
          return currentStudents.map(student => {
            if (student.id !== studentId) return student;

            // Gather all statuses
            const allDays = Object.keys(newRecord);
            let presentCount = 0;
            let totalDays = 0;

            allDays.forEach(d => {
              const stat = newRecord[d][student.id];
              if (stat) {
                totalDays++;
                if (stat === 'Present') presentCount += 1;
                if (stat === 'Late') presentCount += 0.8; // Late counts as 0.8
              }
            });

            const percentage = totalDays > 0 ? (presentCount / totalDays) * 100 : 100;
            return {
              ...student,
              attendancePercentage: parseFloat(percentage.toFixed(1))
            };
          });
        });
      }, 0);

      return newRecord;
    });
  };

  const markTeacherAttendance = (date: string, teacherId: string, status: 'Present' | 'Absent' | 'On Leave') => {
    setTeacherAttendance(prev => {
      const dayRecord = prev[date] || {};
      const newRecord = {
        ...prev,
        [date]: {
          ...dayRecord,
          [teacherId]: status
        }
      };

      // Recalculate teacher attendance percentage
      setTimeout(() => {
        setTeachers(currentTeachers => {
          return currentTeachers.map(teacher => {
            if (teacher.id !== teacherId) return teacher;

            const allDays = Object.keys(newRecord);
            let presentCount = 0;
            let totalDays = 0;

            allDays.forEach(d => {
              const stat = newRecord[d][teacher.id];
              if (stat && stat !== 'On Leave') {
                totalDays++;
                if (stat === 'Present') presentCount++;
              }
            });

            const percentage = totalDays > 0 ? (presentCount / totalDays) * 100 : 100;
            return {
              ...teacher,
              attendancePercentage: parseFloat(percentage.toFixed(1))
            };
          });
        });
      }, 0);

      return newRecord;
    });
  };

  const collectFees = (
    studentId: string,
    amount: number,
    feeType: FeeTransaction['feeType'],
    paymentMethod: FeeTransaction['paymentMethod']
  ) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const randomTxnId = `TXN${Math.floor(1000 + Math.random() * 9000)}`;
    const randomInv = `INV-2026-${Math.floor(100 + Math.random() * 900)}`;

    const newTransaction: FeeTransaction = {
      id: randomTxnId,
      studentId,
      studentName: `${student.firstName} ${student.lastName}`,
      amount,
      paymentDate: new Date().toISOString().split('T')[0],
      paymentMethod,
      status: 'Paid',
      feeType,
      invoiceNumber: randomInv
    };

    setTransactions(prev => [newTransaction, ...prev]);

    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const nextPaid = Math.min(s.feesPaid + amount, s.feesTotal);
        return {
          ...s,
          feesPaid: nextPaid
        };
      }
      return s;
    }));
  };

  const addNotice = (noticeData: Omit<Notice, 'id' | 'date'>) => {
    const newNotice: Notice = {
      ...noticeData,
      id: `N${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().split('T')[0]
    };
    setNotices(prev => [newNotice, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      students,
      teachers,
      transactions,
      notices,
      studentAttendance,
      teacherAttendance,
      addStudent,
      updateStudent,
      deleteStudent,
      addTeacher,
      updateTeacher,
      deleteTeacher,
      markStudentAttendance,
      markTeacherAttendance,
      collectFees,
      addNotice
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
