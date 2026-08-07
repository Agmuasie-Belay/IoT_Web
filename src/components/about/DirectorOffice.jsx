import { motion } from "framer-motion";

import { managementTeam } from "../../data/managementTeam";
import directorImage from "../../assets/img/profile/director.png";
import SubmenuHeading from "../common/SubmenuHeading";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function DirectorOffice() {
  return (
    <div className="bg-white">
      {/* Hero Section */}

      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <SubmenuHeading
            badge="Leadership"
            title="Director's"
            highlight="Office"
            description="The Director's Office provides strategic leadership for the Institute of Technology, advancing excellence in education, research, innovation, and community engagement while supporting the University's mission and national development priorities."
          />
        </div>
      </section>

      {/* Director Profile Section */}

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Director Card */}

          <motion.aside
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center"
          >
            <img
              src={directorImage}
              alt="Director"
              className="w-48 h-48 mx-auto rounded-full object-cover border-4 border-blue-900/10"
            />

            <h3 className="mt-6 text-base font-bold text-blue-900">
              Dr. Abebe Worku Mekonen (PhD)
            </h3>

            <h3 className="mt-2 font-semibold text-slate-700">Director</h3>

            <p className="text-slate-500 mt-1">
              Professor of Civil Engineering
            </p>

            <div className="mt-8 border-t pt-6 text-sm text-slate-600 space-y-2">
              <h4 className="font-bold uppercase tracking-wider text-blue-900">
                Contact
              </h4>

              <p>director.iot@uog.edu.et</p>

              <p>Institute of Technology</p>

              <p>University of Gondar</p>

              <p>Gondar, Ethiopia</p>
            </div>
          </motion.aside>

          {/* Office Content */}

          <motion.article
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-10"
          >
            <div>
              <h2 className="text-2xl font-bold text-blue-900 border-l-4 border-blue-900 pl-4">
                About the Office
              </h2>

              <p className="mt-5 text-slate-600 leading-relaxed">
                The Director's Office serves as the executive leadership office
                of the Institute of Technology. It provides strategic direction
                for academic excellence, research and innovation, institutional
                development, international partnerships, and engagement with
                industry and society.
              </p>

              <p className="mt-4 text-slate-600 leading-relaxed">
                Working collaboratively with departments, faculty members,
                students, alumni, government agencies, and international
                partners, the office seeks to position the Institute among
                Africa's leading engineering and technology institutions.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-blue-900 border-l-4 border-blue-900 pl-4">
                Leadership Responsibilities
              </h2>

              <ul className="mt-5 grid md:grid-cols-2 gap-4 text-slate-600">
                {[
                  "Provide strategic academic leadership.",
                  "Promote research excellence and innovation.",
                  "Strengthen national and international partnerships.",
                  "Support student success and faculty development.",
                  "Lead institutional planning and quality assurance.",
                  "Enhance industry collaboration and technology transfer.",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="bg-slate-50 rounded-lg px-5 py-4 border border-slate-200 hover:shadow-md transition"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Management Team */}

      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold uppercase tracking-wide text-blue-900 mb-10"
          >
            Management Team
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {managementTeam.map((member) => (
              <motion.div
                key={member.id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex gap-5 transition"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover"
                />

                <div>
                  <a
                    href={member.link}
                    className="font-bold text-blue-900 hover:text-blue-700 transition"
                  >
                    {member.name}, {member.title}
                    <span className="ml-1">↗</span>
                  </a>

                  <p className="text-sm text-slate-500 mt-2">
                    <span className="font-semibold">Department:</span>{" "}
                    {member.department}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
