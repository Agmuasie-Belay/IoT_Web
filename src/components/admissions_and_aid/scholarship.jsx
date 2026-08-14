
import React from "react";
//import HeroBanner from "../layout/HeroBanner";
import HeroBanner from "../ui/layout/HeroBanner";
import SectionTitle from "../ui/layout/SectionTitle";
import QuickContactCard from "../ui/cards/QuickContactCard";
import { Award, BookOpen, HeartHandshake, CheckCircle2 } from "lucide-react";

export default function Scholarship() {
  const contactData = {
    title: "Financial Aid & Scholarship Office",
    description: "Need help applying for scholarships or financial assistance? Contact our team.",
    email: "financialaid.iot@uog.edu.et",
    phone: "+251 581 14 9900",
    icon: "handshake",
    color: "green"
  };

  const scholarships = [
    {
      title: "Academic Excellence Scholarship",
      desc: "Awarded to top-performing students demonstrating outstanding academic achievement.",
      icon: Award
    },
    {
      title: "Research Assistantship",
      desc: "Financial support for postgraduate students engaged in groundbreaking research projects.",
      icon: BookOpen
    },
    {
      title: "Need-Based Financial Support",
      desc: "Assistance dedicated to ensuring quality education access for underrepresented candidates.",
      icon: HeartHandshake
    }
  ];

  return (
    <div className="space-y-12">
      <HeroBanner 
        title="Scholarships & Financial Aid" 
        subtitle="Empowering exceptional students through merit-based and need-based financial programs."
        // breadcrumb={["Home", "Admission & Aid", "Scholarships"]}
      />

      <div className="max-w-5xl mx-auto space-y-12 px-4">
        {/* Scholarships List */}
        <section>
          <SectionTitle 
            title="Available Opportunities" 
            subtitle="Explore our range of funding programs designed to assist undergraduate and postgraduate candidates."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {scholarships.map((s, idx) => {
              const IconComp = s.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-3 bg-green-50 text-green-600 rounded-lg w-fit mb-4">
                    <IconComp size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Eligibility Criteria */}
        <section className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <SectionTitle title="Eligibility Criteria" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "High academic standing & GPA maintenance",
              "Demonstrated commitment to research or community",
              "Verified financial need (for need-based grants)",
              "Full-time enrollment status at Io T"
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-gray-100">
                <CheckCircle2 className="text-green-600 shrink-0" size={20} />
                <span className="text-gray-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </section>

<div className="pb-24 md:pb-32">
        <QuickContactCard card={contactData} />
      </div>
      </div>
    </div>
  );
}