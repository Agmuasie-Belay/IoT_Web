import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { getDepartmentBySlug } from "../../../data/departmentsData";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const DepartmentAbout = () => {
  const { slug } = useParams();

  const department = getDepartmentBySlug(slug);

  if (!department) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Department Not Found
          </h1>

          <Link
            to="/"
            className="mt-4 inline-block text-[#0D47A1]"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative min-h-[480px] overflow-hidden">

        {/* Animated Background Image */}
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 1.8,
            ease: "easeOut",
          }}
          className="absolute inset-0"
        >
          <img
            src={department.heroImage}
            alt={department.name}
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Subtle Gradient Cover */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-[#0D47A1]/35" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl items-center px-6">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl text-white"
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300"
            >
              {department.badge || "Academic Department"}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl"
            >
              {department.name}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-3xl text-lg leading-8 text-gray-200 md:text-xl"
            >
              {department.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 h-1 w-20 rounded-full bg-cyan-400"
            />
          </motion.div>

        </div>
      </section>


      {/* =====================================================
          DEPARTMENT OVERVIEW
      ====================================================== */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="grid gap-12 md:grid-cols-3">

          {/* Main Content */}
          <div className="md:col-span-2">

            <p className="text-sm font-semibold uppercase tracking-wider text-[#0D47A1]">
              {department.about?.eyebrow || "About the Department"}
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              {department.about?.title ||
                "Advancing knowledge, innovation, and professional excellence"}
            </h2>

            <div className="mt-7 space-y-5 text-gray-600">

              {department.about?.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className="leading-8"
                >
                  {paragraph}
                </p>
              ))}

            </div>
          </div>


          {/* Department Information */}
          <aside className="h-fit rounded-2xl border border-gray-100 bg-gray-50 p-7 shadow-sm">

            <h3 className="text-xl font-bold text-gray-900">
              Department Information
            </h3>

            <div className="mt-7 space-y-6">

              <InfoItem
                label="Faculty"
                value={department.facultyName}
              />

              {department.school && (
                <InfoItem
                  label="School"
                  value={department.school}
                />
              )}

              {department.shortName && (
                <InfoItem
                  label="Short Name"
                  value={department.shortName}
                />
              )}

              <InfoItem
                label="Academic Unit"
                value={department.academicUnit || "Department"}
              />

              <InfoItem
                label="Established"
                value={department.established || "—"}
              />

              <InfoItem
                label="Academic Programs"
                value={`${department.programs?.length || 0} programs`}
              />

            </div>
          </aside>

        </div>
      </motion.section>


      {/* =====================================================
          MISSION & VISION
      ====================================================== */}
      <section className="bg-gray-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid gap-8 md:grid-cols-2"
          >

            {/* Mission */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl bg-white p-8 shadow-sm"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0D47A1]/10 text-[#0D47A1]">
                <span className="text-xl font-bold">M</span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                Our Mission
              </h3>

              <p className="mt-5 leading-8 text-gray-600">
                {department.mission}
              </p>
            </motion.div>


            {/* Vision */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl bg-white p-8 shadow-sm"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600">
                <span className="text-xl font-bold">V</span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                Our Vision
              </h3>

              <p className="mt-5 leading-8 text-gray-600">
                {department.vision}
              </p>
            </motion.div>

          </motion.div>

        </div>
      </section>


      {/* =====================================================
          ACADEMIC & PROFESSIONAL FOCUS
      ====================================================== */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
        className="mx-auto max-w-7xl px-6 py-20"
      >

        <div className="max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-wider text-[#0D47A1]">
            {department.academicFocus?.eyebrow ||
              "Academic Excellence"}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            {department.academicFocus?.title ||
              "Learning that connects theory with practice"}
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            {department.academicFocus?.description}
          </p>

        </div>


        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-10 grid gap-6 md:grid-cols-3"
        >

          {department.academicFocus?.items?.map((item, index) => (
            <FocusCard
              key={index}
              title={item.title}
              description={item.description}
            />
          ))}

        </motion.div>

      </motion.section>


      {/* =====================================================
          RESEARCH & INNOVATION
      ====================================================== */}
      <section className="bg-[#0D47A1] py-20 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="max-w-3xl"
          >

            <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
              {department.research?.eyebrow ||
                "Research & Innovation"}
            </p>

            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              {department.research?.title ||
                "Creating knowledge that addresses real challenges"}
            </h2>

            <p className="mt-6 leading-8 text-blue-100">
              {department.research?.description}
            </p>

          </motion.div>


          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mt-12 grid gap-6 md:grid-cols-3"
          >

            {department.research?.areas?.map((area, index) => (
              <ResearchCard
                key={index}
                title={area.title}
                description={area.description}
              />
            ))}

          </motion.div>

        </div>
      </section>


      {/* =====================================================
          INDUSTRY & COMMUNITY ENGAGEMENT
      ====================================================== */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
        className="mx-auto max-w-7xl px-6 py-20"
      >

        <div className="grid gap-12 md:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-wider text-[#0D47A1]">
              {department.engagement?.eyebrow ||
                "Engagement & Impact"}
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              {department.engagement?.title}
            </h2>

          </div>

          <div className="space-y-5 text-gray-600">

            {department.engagement?.paragraphs?.map(
              (paragraph, index) => (
                <p
                  key={index}
                  className="leading-8"
                >
                  {paragraph}
                </p>
              )
            )}

          </div>

        </div>

      </motion.section>


      {/* =====================================================
          ACADEMIC PROGRAMS
      ====================================================== */}
      <section className="bg-gray-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >

            <p className="text-sm font-semibold uppercase tracking-wider text-[#0D47A1]">
              Academic Programs
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              {department.programSection?.title ||
                "Programs offered by the department"}
            </h2>

            <p className="mt-5 max-w-3xl leading-8 text-gray-600">
              {department.programSection?.description}
            </p>

          </motion.div>


          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="mt-10 grid gap-6 md:grid-cols-2"
          >

            {department.programs?.map((program, index) => {

              const programName =
                typeof program === "string"
                  ? program
                  : program.name;

              const programDescription =
                typeof program === "string"
                  ? `Academic program within the ${department.name}.`
                  : program.description;

              return (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
                >

                  <div className="flex items-start gap-5">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0D47A1]/10 text-sm font-bold text-[#0D47A1]">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div>

                      <h3 className="font-semibold text-gray-900">
                        {programName}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {programDescription}
                      </p>

                    </div>

                  </div>

                </motion.div>
              );
            })}

          </motion.div>

        </div>
      </section>


      {/* =====================================================
          STUDENT EXPERIENCE
      ====================================================== */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
        className="mx-auto max-w-7xl px-6 py-20"
      >

        <div className="max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-wider text-[#0D47A1]">
            {department.studentExperience?.eyebrow ||
              "Student Experience"}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            {department.studentExperience?.title}
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            {department.studentExperience?.description}
          </p>

        </div>


        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-10 grid gap-6 md:grid-cols-4"
        >

          {department.studentExperience?.items?.map(
            (item, index) => (
              <ExperienceCard
                key={index}
                title={
                  typeof item === "string"
                    ? item
                    : item.title
                }
              />
            )
          )}

        </motion.div>

      </motion.section>


      {/* =====================================================
          STATISTICS
      ====================================================== */}
      <section className="border-t border-gray-100 bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 gap-6 md:grid-cols-4"
          >

            <motion.div variants={fadeUp}>
              <Stat
                value={department.stats?.students ?? "—"}
                label="Students"
              />
            </motion.div>

            <motion.div variants={fadeUp}>
              <Stat
                value={department.stats?.faculty ?? "—"}
                label="Faculty"
              />
            </motion.div>

            <motion.div variants={fadeUp}>
              <Stat
                value={department.stats?.programs ?? "—"}
                label="Programs"
              />
            </motion.div>

            <motion.div variants={fadeUp}>
              <Stat
                value={department.stats?.researchProjects ?? "—"}
                label="Research Projects"
              />
            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          CLOSING CTA
      ====================================================== */}
      <section className="bg-gray-50 py-16">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl px-6 text-center"
        >

          <h2 className="text-3xl font-bold text-gray-900">
            {department.cta?.title ||
              `Explore the ${department.name}`}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            {department.cta?.description ||
              `Discover our academic programs, research activities, faculty expertise, and opportunities within the ${department.name}.`}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              to={`/departments/${department.slug}/programs`}
              className="rounded-lg bg-[#0D47A1] px-6 py-3 font-semibold text-white transition hover:bg-[#083675]"
            >
              Explore Programs
            </Link>

            <Link
              to={`/departments/${department.slug}`}
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:border-[#0D47A1] hover:text-[#0D47A1]"
            >
              Department Home
            </Link>

          </div>

        </motion.div>

      </section>

    </div>
  );
};


/* =========================================================
   SMALL COMPONENTS
========================================================= */

const InfoItem = ({ label, value }) => (
  <div>
    <p className="text-sm text-gray-500">
      {label}
    </p>

    <p className="mt-1 font-semibold leading-6 text-gray-800">
      {value}
    </p>
  </div>
);


const FocusCard = ({ title, description }) => (
  <motion.div
    variants={fadeUp}
    whileHover={{ y: -5 }}
    className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
  >
    <div className="mb-5 h-1 w-10 rounded-full bg-[#0D47A1]" />

    <h3 className="text-xl font-bold text-gray-900">
      {title}
    </h3>

    <p className="mt-4 leading-7 text-gray-600">
      {description}
    </p>
  </motion.div>
);


const ResearchCard = ({ title, description }) => (
  <motion.div
    variants={fadeUp}
    whileHover={{ y: -5 }}
    className="rounded-2xl border border-white/10 bg-white/10 p-7 backdrop-blur-sm"
  >
    <h3 className="text-xl font-bold text-white">
      {title}
    </h3>

    <p className="mt-4 leading-7 text-blue-100">
      {description}
    </p>
  </motion.div>
);


const ExperienceCard = ({ title }) => (
  <motion.div
    variants={fadeUp}
    whileHover={{ y: -4 }}
    className="rounded-xl border border-gray-100 bg-gray-50 p-6"
  >
    <div className="mb-4 h-2 w-2 rounded-full bg-cyan-500" />

    <h3 className="font-semibold text-gray-900">
      {title}
    </h3>
  </motion.div>
);


const Stat = ({ value, label }) => (
  <div className="rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm">

    <div className="text-3xl font-bold text-[#0D47A1] md:text-4xl">
      {value}
    </div>

    <div className="mt-2 text-sm font-medium text-gray-500">
      {label}
    </div>

  </div>
);

export default DepartmentAbout;