
import React from "react";
//import HeroBanner from "../layout/HeroBanner";
import HeroBanner from "../ui/layout/HeroBanner";
import SectionTitle from "../ui/layout/SectionTitle";
import QuickContactCard from "../ui/cards/QuickContactCard";
import { DollarSign, Clock, CreditCard, ShieldCheck } from "lucide-react";

export default function Tuition() {
  const contactData = {
    title: "Student Finance Office",
    description: "Inquiries about tuition fees, billing, or payment schedules.",
    email: "finance.iot@uog.edu.et",
    phone: "+251 581 14 3322",
    icon: "clipboard",
    color: "teal"
  };

  return (
    <div className="space-y-12">
      <HeroBanner 
        title="Tuition & Fees" 
        subtitle="Transparent pricing and structured payment schedules for all academic programs."
        // breadcrumb={["Home", "Admission & Aid", "Tuition"]}
      />

      <div className="max-w-5xl mx-auto space-y-12 px-4">
        {/* Fee Structures */}
        <section>
          <SectionTitle 
            title="Tuition Breakdown" 
            subtitle="Overview of fees based on program level and student category."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-[#0F4C81] mb-2">Undergraduate</h3>
              <p className="text-gray-600 text-sm mb-4">Regular government-sponsored and self-sponsored program fee rates.</p>
              <div className="text-2xl font-bold text-gray-900">Per Credit Hour</div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-[#0F4C81] mb-2">Postgraduate (MSc)</h3>
              <p className="text-gray-600 text-sm mb-4">Master's course tuition, laboratory fees, and thesis examination costs.</p>
              <div className="text-2xl font-bold text-gray-900">Per Semester</div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-[#0F4C81] mb-2">Doctoral (PhD)</h3>
              <p className="text-gray-600 text-sm mb-4">Research infrastructure and dissertation defense fee structure.</p>
              <div className="text-2xl font-bold text-gray-900">Custom Track</div>
            </div>
          </div>
        </section>

        {/* Payment Policy */}
        <section className="bg-blue-50/50 p-8 rounded-2xl border border-blue-100">
          <SectionTitle title="Payment Guidelines & Policies" />
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <Clock className="text-[#0F4C81]" size={20} />
              <span>Payments must be completed prior to the start of each semester registration week.</span>
            </li>
            <li className="flex items-center gap-3">
              <CreditCard className="text-[#0F4C81]" size={20} />
              <span>Multiple payment methods supported (Direct Bank Transfer, Mobile Banking).</span>
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck className="text-[#0F4C81]" size={20} />
              <span>Official clearance required for semester examination hall entry.</span>
            </li>
          </ul>
        </section>

        <div className="pb-24 md:pb-32">
                <QuickContactCard card={contactData} />
              </div>
      </div>
    </div>
  );
}