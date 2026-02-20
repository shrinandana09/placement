/**
 * MOCK STUDENT DATABASE
 * In production, this would come from the backend API
 */

export interface Student {
  id: number;
  name: string;
  cgpa: number;
  backlogs: number;
  branch: "CSE" | "IT" | "ECE" | "MCA";
}

export const mockStudents: Student[] = [
  { id: 1, name: "Akshay Kumar", cgpa: 8.5, backlogs: 0, branch: "CSE" },
  { id: 2, name: "Priya Sharma", cgpa: 7.8, backlogs: 1, branch: "IT" },
  { id: 3, name: "Rajesh Patel", cgpa: 8.2, backlogs: 0, branch: "CSE" },
  { id: 4, name: "Neha Singh", cgpa: 7.5, backlogs: 2, branch: "ECE" },
  { id: 5, name: "Arjun Desai", cgpa: 8.9, backlogs: 0, branch: "CSE" },
  { id: 6, name: "Pooja Gupta", cgpa: 7.2, backlogs: 1, branch: "IT" },
  { id: 7, name: "Vikram Joshi", cgpa: 8.4, backlogs: 0, branch: "MCA" },
  { id: 8, name: "Sandiya Khan", cgpa: 7.9, backlogs: 0, branch: "CSE" },
  { id: 9, name: "Rohan Verma", cgpa: 8.1, backlogs: 1, branch: "IT" },
  { id: 10, name: "Aisha Rao", cgpa: 8.7, backlogs: 0, branch: "ECE" },
  { id: 11, name: "Mohit Singh", cgpa: 7.6, backlogs: 2, branch: "CSE" },
  { id: 12, name: "Deepika Mehta", cgpa: 8.3, backlogs: 0, branch: "IT" },
  { id: 13, name: "Nikhil Reddy", cgpa: 7.4, backlogs: 1, branch: "MCA" },
  { id: 14, name: "Shruti Nair", cgpa: 8.6, backlogs: 0, branch: "CSE" },
  { id: 15, name: "Suvir Das", cgpa: 7.7, backlogs: 0, branch: "ECE" },
];
