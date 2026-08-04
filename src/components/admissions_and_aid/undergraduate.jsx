import React, { useState } from "react";
//import HeroBanner from "../layout/HeroBanner";
import HeroBanner from "../ui/layout/HeroBanner";
import SectionTitle from "../ui/layout/SectionTitle";
import QuickContactCard from "../ui/cards/QuickContactCard";
import { BookOpen, CheckCircle, FileText, Send } from "lucide-react";

export default function Undergraduate() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    program: "Software Engineering",
    gpa: "",
    documents: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Undergraduate application submitted successfully!");
  };

  const contactData = {
    title: "Undergraduate Admissions Office",
    description: "Questions about entry requirements or the application process? Reach out to our dedicated support team.",
    email: "undergrad.admissions@uog.edu.et",
    phone: "+251 581 14 1234",
    icon: "graduation-cap",
    color: "blue"
  };

  return (
    <div className="space-y-12">
      <HeroBanner 
        title="Undergraduate Admissions" 
        subtitle="Start your engineering journey with our top-tier Bachelor of Science programs."
        breadcrumb={["Home", "Admission & Aid", "Undergraduate"]}
      />

      <div className="max-w-4xl mx-auto space-y-10 px-4">
        {/* Overview Section */}
        <section>
          <SectionTitle 
            title="Admission Requirements" 
            subtitle="Criteria for regular and transfer students entering our BSc programs."
          />
          <ul className="space-y-3 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircle className="text-green-600 mt-1 shrink-0" size={20} />
              <span>Completion of Ethiopian University Entrance Examination (EUEE) with passing cut-off marks.</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircle className="text-green-600 mt-1 shrink-0" size={20} />
              <span>Official High School Transcript (Grades 9–12).</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircle className="text-green-600 mt-1 shrink-0" size={20} />
              <span>Strong background in Mathematics, Physics, and English proficiency.</span>
            </li>
          </ul>
        </section>

        {/* Application Form */}
        <section className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="text-[#0F4C81]" size={28} />
            <h2 className="text-2xl font-bold text-[#0F4C81]">Online Application Portal</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Intended Program</label>
                <select 
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none bg-white"
                  onChange={(e) => setFormData({...formData, program: e.target.value})}
                >
                  <option>Computer Engineering</option>
                  <option>Electrical Engineering</option>
                  <option>Software Engineering</option>
                  <option>Mechanical Engineering</option>
                  <option>Civil Engineering</option>
                </select>
              </div>
            </div>

            <button 
              type="submit" 
              className="inline-flex items-center gap-2 bg-[#0F4C81] hover:bg-blue-900 text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-pointer"
            >
              <Send size={18} />
              Submit Undergraduate Application
            </button>
          </form>
        </section>

        {/* Contact Info */}
        <QuickContactCard card={contactData} />
      </div>
    </div>
  );
}