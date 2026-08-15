// src/pages/DepartmentContact.jsx
// ============================================
// NEW: This is the department contact page
// ============================================
import { useOutletContext } from "react-router-dom";
import DepartmentContactComponent from "../components/faculty_and_research/DepartmentContact";

export default function DepartmentContact() {
  // Get department data from the layout context
  const { department } = useOutletContext();
  return <DepartmentContactComponent department={department} />;
}