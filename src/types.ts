export type UserRole = 'admin' | 'staff' | 'teacher' | 'parent' | 'super-admin' | null;

export interface User {
  id: string;
  name: string;
  role: UserRole;
  schoolCode?: string;
  admissionNo?: string;
}

export interface Student {
  id: string;
  name: string;
  admissionNo: string;
  class: string;
  parentName: string;
  contact: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  contact: string;
}

export interface Result {
  studentId: string;
  admissionNo: string;
  className: string;
  subjects: {
    name: string;
    score: number;
    grade: string;
  }[];
  term: string;
  year: number;
}

export interface Message {
  id: string;
  sender: string;
  role: UserRole;
  content: string;
  timestamp: string;
  isAnnouncement?: boolean;
}

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  imageUrl: string;
}