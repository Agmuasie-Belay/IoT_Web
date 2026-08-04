import React, { useState } from "react";
import HeroBanner from "../ui/layout/HeroBanner";
import SectionTitle from "../ui/layout/SectionTitle";
import QuickContactCard from "../ui/cards/QuickContactCard";
import { GraduationCap, CheckCircle, Send } from "lucide-react";

export default function Postgraduate() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    degreeLevel: "MSc",
    researchInterest: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Postgraduate application submitted successfully!");
  };

  const contactData = {
    title: "Postgraduate Studies Office",
    description: "For questions regarding Master's and PhD research programs, reach out to our team.",
    email: "postgrad.admissions@uog.edu.et",
    phone: "+251 581 14 5678",
    icon: "graduation-cap",
    color: "purple"
  };

  return (
    <div className="space-y-12">
      <HeroBanner 
        title="Postgraduate Admissions" 
        subtitle="Advance your technical career with advanced Master's and PhD research programs."
        breadcrumb={["Home", "Admission & Aid", "Postgraduate"]}
      />

      <div className="max-w-4xl mx-auto space-y-10 px-4">
        {/* Requirements */}
        <section>
          <SectionTitle 
            title="Graduate Eligibility Criteria" 
            subtitle="Requirements for Master of Science (MSc) and PhD Applicants."
          />
          <ul className="space-y-3 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircle className="text-purple-600 mt-1 shrink-0" size={20} />
              <span>Accredited Bachelor's Degree in Engineering, Computer Science, or related fields.</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircle className="text-purple-600 mt-1 shrink-0" size={20} />
              <span>Minimum cumulative GPA (CGPA) meeting national postgraduate entrance guidelines.</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircle className="text-purple-600 mt-1 shrink-0" size={20} />
              <span>Concept Paper/Statement of Purpose for research-based master's and PhD tracks.</span>
            </li>
          </ul>
        </section>

        {/* Application Form */}
        <section className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="text-[#0F4C81]" size={28} />
            <h2 className="text-2xl font-bold text-[#0F4C81]">Postgraduate Application Form</h2>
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Degree Level</label>
                <select 
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none bg-white"
                  onChange={(e) => setFormData({...formData, degreeLevel: e.target.value})}
                >
                  <option value="MSc">Master of Science (MSc)</option>
                  <option value="PhD">Doctor of Philosophy (PhD)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Proposed Research Area</label>
              <textarea 
                rows="3"
                placeholder="Briefly describe your research interests (e.g. IoT, Machine Learning, Power Systems)..."
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
                onChange={(e) => setFormData({...formData, researchInterest: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="inline-flex items-center gap-2 bg-[#0F4C81] hover:bg-blue-900 text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-pointer"
            >
              <Send size={18} />
              Submit Graduate Application
            </button>
          </form>
        </section>

        <QuickContactCard card={contactData} />
      </div>
    </div>
  );
}