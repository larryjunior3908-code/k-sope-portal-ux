import { Student, Staff, Result, Message, SchoolEvent } from './types';

export const mockStudents: Student[] = [
  { id: '1', name: 'John Doe', admissionNo: 'ADM001', class: 'Grade 4', parentName: 'Jane Doe', contact: '0712345678' },
  { id: '2', name: 'Mary Smith', admissionNo: 'ADM002', class: 'Grade 5', parentName: 'Mark Smith', contact: '0723456789' },
  { id: '3', name: 'Peter Pan', admissionNo: 'ADM003', class: 'Grade 4', parentName: 'Wendy Pan', contact: '0734567890' },
];

export const mockStaff: Staff[] = [
  { id: '1', name: 'Alice Johnson', role: 'Principal', contact: '0744556677' },
  { id: '2', name: 'Bob Wilson', role: 'Teacher', contact: '0755667788' },
];

export const mockResults: Result[] = [
  {
    studentId: '1',
    admissionNo: 'ADM001',
    className: 'Grade 4',
    subjects: [
      { name: 'Mathematics', score: 85, grade: 'A' },
      { name: 'English', score: 78, grade: 'B' },
      { name: 'Science', score: 92, grade: 'A' },
    ],
    term: 'Term 1',
    year: 2024,
  },
  {
    studentId: '2',
    admissionNo: 'ADM002',
    className: 'Grade 5',
    subjects: [
      { name: 'Mathematics', score: 72, grade: 'B' },
      { name: 'English', score: 88, grade: 'A' },
      { name: 'Science', score: 65, grade: 'C' },
    ],
    term: 'Term 1',
    year: 2024,
  },
];

export const mockMessages: Message[] = [
  {
    id: '1',
    sender: 'School Admin',
    role: 'admin',
    content: 'Welcome to the new school term! Please check the events calendar.',
    timestamp: '2024-03-20 09:00',
    isAnnouncement: true,
  },
  {
    id: '2',
    sender: 'Alice Johnson',
    role: 'staff',
    content: 'Parents meeting scheduled for next Friday at 4 PM.',
    timestamp: '2024-03-21 14:30',
    isAnnouncement: true,
  },
  {
    id: '3',
    sender: 'Jane Doe',
    role: 'parent',
    content: 'Can I get more information about the school trip?',
    timestamp: '2024-03-22 10:15',
  },
];

export const mockEvents: SchoolEvent[] = [
  {
    id: '1',
    title: 'Sports Day 2024',
    description: 'An exciting day of athletics and fun competition.',
    date: '2024-06-15',
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0ee9b380-cd90-4f68-be33-25b82fea32c9/event-sports-day-216918ec-1778351976748.webp',
  },
  {
    id: '2',
    title: 'Open Day',
    description: 'Welcome parents to view students work and meet teachers.',
    date: '2024-07-10',
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0ee9b380-cd90-4f68-be33-25b82fea32c9/event-classroom-50e6ed17-1778351976751.webp',
  },
  {
    id: '3',
    title: 'Graduation Ceremony',
    description: 'Celebrating the achievements of our graduating class.',
    date: '2024-11-20',
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0ee9b380-cd90-4f68-be33-25b82fea32c9/event-graduation-c1a0a5c3-1778351976286.webp',
  },
];