/**
 * MOCK COMPANIES & APPLICATIONS DATA
 * In production: fetched from backend API
 */

export interface Company {
  id: number;
  name: string;
  role: string;
  cgpaRequired: number;
  backlogs: number;
  branches: string[];
  salary: string;
  location: string;
}

export interface Application {
  id: number;
  companyId: number;
  companyName: string;
  role: string;
  status: "Applied" | "Aptitude" | "Cleared" | "Interview" | "Selected" | "Rejected";
  appliedDate: string;
  salary: string;
}

export const mockCompanies: Company[] = [
  {
    id: 1,
    name: "Google",
    role: "Software Engineer",
    cgpaRequired: 7.5,
    backlogs: 0,
    branches: ["CSE", "IT"],
    salary: "₹60 LPA",
    location: "Bangalore",
  },
  {
    id: 2,
    name: "Microsoft",
    role: "Product Manager",
    cgpaRequired: 7.0,
    backlogs: 1,
    branches: ["CSE", "IT", "ECE"],
    salary: "₹55 LPA",
    location: "Pune",
  },
  {
    id: 3,
    name: "Amazon",
    role: "Backend Engineer",
    cgpaRequired: 7.2,
    backlogs: 0,
    branches: ["CSE", "IT"],
    salary: "₹58 LPA",
    location: "Bangalore",
  },
  {
    id: 4,
    name: "TCS",
    role: "Consultant",
    cgpaRequired: 6.5,
    backlogs: 2,
    branches: ["CSE", "IT", "ECE", "MCA"],
    salary: "₹30 LPA",
    location: "Multiple",
  },
  {
    id: 5,
    name: "Infosys",
    role: "Senior Systems Engineer",
    cgpaRequired: 6.8,
    backlogs: 2,
    branches: ["CSE", "IT", "ECE"],
    salary: "₹32 LPA",
    location: "Multiple",
  },
];

export const mockApplications: Application[] = [
  {
    id: 1,
    companyId: 1,
    companyName: "Google",
    role: "Software Engineer",
    status: "Interview",
    appliedDate: "2024-01-15",
    salary: "₹60 LPA",
  },
  {
    id: 2,
    companyId: 2,
    companyName: "Microsoft",
    role: "Product Manager",
    status: "Applied",
    appliedDate: "2024-01-20",
    salary: "₹55 LPA",
  },
  {
    id: 3,
    companyId: 3,
    companyName: "Amazon",
    role: "Backend Engineer",
    status: "Cleared",
    appliedDate: "2024-01-10",
    salary: "₹58 LPA",
  },
  {
    id: 4,
    companyId: 4,
    companyName: "TCS",
    role: "Consultant",
    status: "Selected",
    appliedDate: "2024-01-05",
    salary: "₹30 LPA",
  },
];
