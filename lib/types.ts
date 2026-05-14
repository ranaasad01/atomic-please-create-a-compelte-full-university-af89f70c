export type UserRole = 'admin' | 'dean' | 'hod' | 'faculty' | 'student' | 'finance';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  avatar?: string;
}

export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  email: string;
  phone: string;
  cnic: string;
  department: string;
  program: string;
  semester: number;
  session: string;
  status: 'active' | 'inactive' | 'graduated' | 'suspended';
  gpa: number;
  cgpa: number;
  feeStatus: 'paid' | 'pending' | 'overdue';
  admissionDate: string;
  address: string;
  guardian: string;
  guardianPhone: string;
  image?: string;
  courses: string[];
  attendance: number;
}

export interface Faculty {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  cnic: string;
  department: string;
  designation: string;
  qualification: string;
  specialization: string;
  experience: number;
  status: 'active' | 'on-leave' | 'retired';
  joinDate: string;
  courses: string[];
  image?: string;
  publications: number;
  researchAreas: string[];
}

export interface Department {
  id: string;
  name: string;
  code: string;
  faculty: string;
  hod: string;
  established: number;
  totalStudents: number;
  totalFaculty: number;
  programs: string[];
  description: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  department: string;
  creditHours: number;
  semester: number;
  type: 'core' | 'elective' | 'lab';
  instructor: string;
  maxStudents: number;
  enrolledStudents: number;
  prerequisites: string[];
  description: string;
  schedule: string;
}

export interface TimetableSlot {
  id: string;
  courseCode: string;
  courseName: string;
  instructor: string;
  room: string;
  day: string;
  startTime: string;
  endTime: string;
  department: string;
  semester: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  markedBy: string;
}

export interface Examination {
  id: string;
  courseCode: string;
  courseName: string;
  department: string;
  semester: number;
  examType: 'midterm' | 'final' | 'quiz' | 'assignment';
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  invigilator: string;
  totalMarks: number;
  status: 'scheduled' | 'ongoing' | 'completed';
}

export interface Result {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  creditHours: number;
  midterm: number;
  finalExam: number;
  assignments: number;
  total: number;
  grade: string;
  gradePoints: number;
  semester: number;
  session: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  department: string;
  semester: number;
  feeType: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
  challanNo?: string;
}

export interface Scholarship {
  id: string;
  name: string;
  type: 'merit' | 'need-based' | 'sports' | 'government' | 'hafiz-quran';
  amount: number;
  seats: number;
  awarded: number;
  eligibility: string;
  deadline: string;
  status: 'open' | 'closed' | 'processing';
  description: string;
}

export interface HostelRoom {
  id: string;
  roomNumber: string;
  hostelName: string;
  type: 'single' | 'double' | 'triple';
  capacity: number;
  occupied: number;
  floor: number;
  status: 'available' | 'full' | 'maintenance';
  residents: string[];
  monthlyFee: number;
}

export interface LibraryBook {
  id: string;
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  year: number;
  category: string;
  totalCopies: number;
  availableCopies: number;
  location: string;
  status: 'available' | 'borrowed' | 'reserved';
}

export interface BorrowingRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  borrowerId: string;
  borrowerName: string;
  borrowerType: 'student' | 'faculty';
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  fine: number;
  status: 'active' | 'returned' | 'overdue';
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  category: 'academic' | 'exam' | 'fee' | 'hostel' | 'general' | 'urgent';
  postedBy: string;
  postedDate: string;
  expiryDate: string;
  isPinned: boolean;
  targetAudience: string[];
}

export interface AcademicEvent {
  id: string;
  title: string;
  description: string;
  type: 'holiday' | 'exam' | 'enrollment' | 'convocation' | 'seminar' | 'sports' | 'cultural';
  startDate: string;
  endDate: string;
  venue?: string;
  organizer?: string;
}

export interface AdmissionApplication {
  id: string;
  applicantName: string;
  email: string;
  phone: string;
  cnic: string;
  program: string;
  department: string;
  session: string;
  matricMarks: number;
  interMarks: number;
  testScore: number;
  status: 'pending' | 'shortlisted' | 'admitted' | 'rejected' | 'waitlisted';
  appliedDate: string;
  merit: number;
}
