// import React, { useState } from "react";
// import HeroBanner from "../ui/layout/HeroBanner";
// import SectionTitle from "../ui/layout/SectionTitle";
// import QuickContactCard from "../ui/cards/QuickContactCard";
// import { GraduationCap, CheckCircle, Send } from "lucide-react";

// export default function Postgraduate() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     degreeLevel: "MSc",
//     researchInterest: "",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Postgraduate application submitted successfully!");
//   };

//   const contactData = {
//     title: "Postgraduate Studies Office",
//     description: "For questions regarding Master's and PhD research programs, reach out to our team.",
//     email: "postgrad.admissions@uog.edu.et",
//     phone: "+251 581 14 5678",
//     icon: "graduation-cap",
//     color: "purple"
//   };

//   return (
//     <div className="space-y-12">
//       <HeroBanner 
//         title="Postgraduate Admissions" 
//         subtitle="Advance your technical career with advanced Master's and PhD research programs."
//         breadcrumb={["Home", "Admission & Aid", "Postgraduate"]}
//       />

//       <div className="max-w-4xl mx-auto space-y-10 px-4">
//         {/* Requirements */}
//         <section>
//           <SectionTitle 
//             title="Graduate Eligibility Criteria" 
//             subtitle="Requirements for Master of Science (MSc) and PhD Applicants."
//           />
//           <ul className="space-y-3 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
//             <li className="flex items-start gap-3 text-gray-700">
//               <CheckCircle className="text-purple-600 mt-1 shrink-0" size={20} />
//               <span>Accredited Bachelor's Degree in Engineering, Computer Science, or related fields.</span>
//             </li>
//             <li className="flex items-start gap-3 text-gray-700">
//               <CheckCircle className="text-purple-600 mt-1 shrink-0" size={20} />
//               <span>Minimum cumulative GPA (CGPA) meeting national postgraduate entrance guidelines.</span>
//             </li>
//             <li className="flex items-start gap-3 text-gray-700">
//               <CheckCircle className="text-purple-600 mt-1 shrink-0" size={20} />
//               <span>Concept Paper/Statement of Purpose for research-based master's and PhD tracks.</span>
//             </li>
//           </ul>
//         </section>

//         {/* Application Form */}
//         <section className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
//           <div className="flex items-center gap-3 mb-6">
//             <GraduationCap className="text-[#0F4C81]" size={28} />
//             <h2 className="text-2xl font-bold text-[#0F4C81]">Postgraduate Application Form</h2>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
//                 <input 
//                   type="text" 
//                   required
//                   className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
//                   onChange={(e) => setFormData({...formData, fullName: e.target.value})}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Degree Level</label>
//                 <select 
//                   className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none bg-white"
//                   onChange={(e) => setFormData({...formData, degreeLevel: e.target.value})}
//                 >
//                   <option value="MSc">Master of Science (MSc)</option>
//                   <option value="PhD">Doctor of Philosophy (PhD)</option>
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Proposed Research Area</label>
//               <textarea 
//                 rows="3"
//                 placeholder="Briefly describe your research interests (e.g. IoT, Machine Learning, Power Systems)..."
//                 className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
//                 onChange={(e) => setFormData({...formData, researchInterest: e.target.value})}
//               ></textarea>
//             </div>

//             <button 
//               type="submit" 
//               className="inline-flex items-center gap-2 bg-[#0F4C81] hover:bg-blue-900 text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-pointer"
//             >
//               <Send size={18} />
//               Submit Graduate Application
//             </button>
//           </form>
//         </section>

//         <QuickContactCard card={contactData} />
//       </div>
//     </div>
//   );
// }
import React from 'react';
import HeroBanner from '../ui/layout/HeroBanner.jsx';
import SectionTitle from '../ui/layout/SectionTitle.jsx';

export default function PostgraduateAdmission() {
  const iotPrograms = [
    {
      department: "Computer Engineering",
      degrees: [
        "MSc in Computer Engineering (Software Systems / Networking)",
        "PhD in Computer Science & Engineering"
      ]
    },
    {
      department: "Electrical & Computer Engineering",
      degrees: [
        "MSc in Power Systems Engineering",
        "MSc in Communication Systems Engineering",
        "MSc in Control Engineering"
      ]
    },
    {
      department: "Civil & Environmental Engineering",
      degrees: [
        "MSc in Structural Engineering",
        "MSc in Geotechnical Engineering",
        "MSc in Water Resources & Hydraulic Engineering",
        "MSc in Construction Technology & Management"
      ]
    },
    {
      department: "Mechanical & Industrial Engineering",
      degrees: [
        "MSc in Thermal Engineering",
        "MSc in Mechanical Design & Manufacturing",
        "MSc in Industrial Engineering & Management"
      ]
    },
    {
      department: "Chemical & Biomedical Engineering",
      degrees: [
        "MSc in Chemical Engineering (Process Systems / Environmental)",
        "MSc in Biomedical Engineering"
      ]
    }
  ];

  const applicationSteps = [
    {
      step: "01",
      title: "NGAT Requirement",
      desc: "Applicants must take and pass the National Graduate Admission Test (NGAT) administered by the Ministry of Education."
    },
    {
      step: "02",
      title: "Access University Portal",
      desc: "Visit the official portal at portal.uog.edu.et, click on 'Programs', and select your preferred IoT MSc or PhD stream."
    },
    {
      step: "03",
      title: "Pay Application Fee",
      desc: "Deposit the fee into CBE Account 1000018782492 (University of Gondar Special Fund). MSc: 200 ETB | PhD: 300 ETB. Keep the Transaction Reference Number (Tr. Ref)."
    },
    {
      step: "04",
      title: "Complete Online Application",
      desc: "Fill out the online application form and upload all required credentials, bank receipt reference, and official documents."
    },
    {
      step: "05",
      title: "Department Exam & Interview",
      desc: "Sit for the specialized IoT department entrance examination and interview scheduled on the portal notice board."
    }
  ];

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      {/* 1. Hero Banner */}
      <HeroBanner 
        title="Postgraduate Admissions 2026/27" 
        subtitle="Institute of Technology (IoT) – Master of Science (MSc) & PhD Programs"
        breadcrumb={["Home", "Admission & Aid", "Postgraduate"]}
      />

      <div className="max-w-6xl mx-auto px-4 space-y-12">
        {/* Callout Notice */}
        <div className="bg-amber-50 border-l-4 border-amber-800 p-5 rounded-r-lg shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 bg-amber-800 text-white font-bold text-xs rounded uppercase mb-1">
              Call for Applications 2026/27
            </span>
            <h3 className="text-lg font-serif font-bold text-gray-900">
              Applications are Open for MSc & PhD Programs at IoT
            </h3>
            <p className="text-sm text-gray-700">
              Submit your application online through the University of Gondar Portal.
            </p>
          </div>
          <a
            href="https://portal.uog.edu.et"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-amber-800 hover:bg-amber-900 text-white font-medium text-sm rounded-md transition-colors shrink-0"
          >
            Apply via UoG Portal →
          </a>
        </div>

        {/* 2. Offered IoT Graduate Programs */}
        <section className="space-y-6">
          <SectionTitle 
            title="IoT Postgraduate Programs" 
            subtitle="Explore specialized MSc and Doctoral fields in engineering and technology."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {iotPrograms.map((prog, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-amber-900 mb-3 border-b border-gray-100 pb-2">
                    {prog.department}
                  </h4>
                  <ul className="space-y-2">
                    {prog.degrees.map((deg, dIdx) => (
                      <li key={dIdx} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-amber-800 font-bold">•</span>
                        <span>{deg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Application Process Workflow */}
        <section className="space-y-6">
          <SectionTitle 
            title="How to Apply" 
            subtitle="Follow these official steps to complete your admission process."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {applicationSteps.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex flex-col">
                <span className="text-2xl font-serif font-extrabold text-amber-800/40 mb-1">
                  {item.step}
                </span>
                <h5 className="font-bold text-gray-900 text-base mb-1">{item.title}</h5>
                <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Admission Requirements & Documents */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Requirements */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-serif text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
              General Admission Requirements
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-amber-800 font-bold">✓</span>
                <span>An earned Bachelor’s degree in a relevant engineering or technology discipline from a recognized institution with a competitive CGPA.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-800 font-bold">✓</span>
                <span>Valid NGAT (National Graduate Admission Test) pass result.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-800 font-bold">✓</span>
                <span>Passing score on the IoT Departmental Entrance Examination and Oral Interview.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-800 font-bold">✓</span>
                <span>For PhD Applicants: Master’s degree in a relevant field, research concept note, and publications (optional but recommended).</span>
              </li>
            </ul>
          </div>

          {/* Required Attachments */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-serif text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
              Required Documents to Upload
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-amber-800 font-bold">•</span>
                <span>Original Degree Certificate & Official Transcripts (request previous university to send hard copy to UoG Registrar).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-800 font-bold">•</span>
                <span>Bank Transaction Reference (Tr. Ref) receipt for application fee payment.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-800 font-bold">•</span>
                <span>Signed and stamped official Sponsorship Letter (if sponsored by a government or private organization).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-800 font-bold">•</span>
                <span>Three recommendation letters & Concept Note (specifically required for PhD applicants).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-800 font-bold">•</span>
                <span>Equivalence Certificate from Education & Training Authority (ETA) if degree was earned abroad.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 5. CBE Bank Payment Info */}
        <section className="bg-gray-900 text-white p-6 rounded-lg shadow-sm space-y-4">
          <h3 className="font-serif text-xl font-bold text-amber-400">
            Payment & Bank Account Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-gray-700 p-4 rounded bg-gray-800/50">
              <span className="text-gray-400 text-xs block">Bank Name</span>
              <span className="font-bold text-white text-base">Commercial Bank of Ethiopia (CBE)</span>
            </div>
            <div className="border border-gray-700 p-4 rounded bg-gray-800/50">
              <span className="text-gray-400 text-xs block">Account Name</span>
              <span className="font-bold text-white text-base">UoG Special Fund Account</span>
            </div>
            <div className="border border-gray-700 p-4 rounded bg-gray-800/50">
              <span className="text-gray-400 text-xs block">Account Number</span>
              <span className="font-bold text-amber-400 text-lg font-mono">1000018782492</span>
            </div>
          </div>
          <p className="text-xs text-gray-400 italic">
            * Application Fees: 200 ETB for Master's Degree (MSc) | 300 ETB for Doctoral Degree (PhD).
          </p>
        </section>
      </div>
    </div>
  );
}