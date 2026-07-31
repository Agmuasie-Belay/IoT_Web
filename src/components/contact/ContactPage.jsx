import { Mail, Phone, MapPin, User, Building } from "lucide-react";

const departments = [
  {
    id: 1,
    name: "Department of Computer Science",
    head: "Dr. Abebe Kebede",
    email: "cs@iot.uog.edu.et",
    phone: "+251-58-111-0001",
    location: "IoT Main Building, 2nd Floor",
    description: "Software Engineering, AI, Data Science"
  },
  {
    id: 2,
    name: "Department of Electrical and Computer Engineering",
    head: "Dr. Genet Tsegaye",
    email: "ece@iot.uog.edu.et",
    phone: "+251-58-111-0002",
    location: "IoT Main Building, 3rd Floor",
    description: "Power Systems, Electronics, Communications"
  },
  {
    id: 3,
    name: "Department of Mechanical Engineering",
    head: "Dr. Tewodros Ayele",
    email: "mech@iot.uog.edu.et",
    phone: "+251-58-111-0003",
    location: "IoT Workshop Building",
    description: "Thermodynamics, Design, Manufacturing"
  },
  {
    id: 4,
    name: "Department of Civil Engineering",
    head: "Dr. Hiwot Girma",
    email: "civil@iot.uog.edu.et",
    phone: "+251-58-111-0004",
    location: "IoT Main Building, 1st Floor",
    description: "Structural, Transportation, Water Resources"
  },
  {
    id: 5,
    name: "Department of Chemical Engineering",
    head: "Dr. Yonas Assefa",
    email: "chem@iot.uog.edu.et",
    phone: "+251-58-111-0005",
    location: "IoT Science Building",
    description: "Process Engineering, Materials, Energy"
  },
  {
    id: 6,
    name: "Department of Biomedical Engineering",
    head: "Dr. Selam Tesfaye",
    email: "bme@iot.uog.edu.et",
    phone: "+251-58-111-0006",
    location: "IoT Medical Technology Center",
    description: "Medical Devices, Imaging, Biomechanics"
  },
  {
    id: 7,
    name: "Department of Architecture and Urban Planning",
    head: "Dr. Dawit Hailu",
    email: "arch@iot.uog.edu.et",
    phone: "+251-58-111-0007",
    location: "IoT Design Studio",
    description: "Urban Design, Sustainable Architecture"
  },
  {
    id: 8,
    name: "Department of Industrial Engineering",
    head: "Dr. Marta Yohannes",
    email: "ie@iot.uog.edu.et",
    phone: "+251-58-111-0008",
    location: "IoT Production Building",
    description: "Operations, Supply Chain, Quality"
  },
  {
    id: 9,
    name: "Department of Geological Engineering",
    head: "Dr. Tesfaye Mamo",
    email: "geo@iot.uog.edu.et",
    phone: "+251-58-111-0009",
    location: "IoT Earth Science Center",
    description: "Mining, Geotechnics, Hydrology"
  },
  {
    id: 10,
    name: "Department of Agricultural Engineering",
    head: "Dr. Ayelech Worku",
    email: "agri@iot.uog.edu.et",
    phone: "+251-58-111-0010",
    location: "IoT Agriculture Technology Center",
    description: "Farm Machinery, Irrigation, Post-Harvest"
  }
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#003366] mb-4">Contact Us</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Institute of Technology, University of Gondar
          </p>
        </div>

        {/* Institute Main Contact */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold text-[#003366] mb-6">Institute of Technology - Main Office</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <MapPin className="text-[#003366] mt-1" size={20} />
              <div>
                <p className="font-medium">Address</p>
                <p className="text-gray-600">University of Gondar,<br />Institute of Technology<br />Gondar, Ethiopia</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="text-[#003366] mt-1" size={20} />
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-gray-600">+251-58-111-0000</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="text-[#003366] mt-1" size={20} />
              <div>
                <p className="font-medium">Email</p>
                <p className="text-gray-600">info@iot.uog.edu.et</p>
              </div>
            </div>
          </div>
        </div>

        {/* Departments Grid */}
        <h2 className="text-2xl font-semibold text-[#003366] mb-6">Department Contacts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div key={dept.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border-l-4 border-[#003366]">
              <div className="flex items-start gap-3 mb-4">
                <Building className="text-[#003366] mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-lg text-[#003366]">{dept.name}</h3>
                  <p className="text-sm text-gray-500">{dept.description}</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-gray-400" />
                  <span className="text-gray-700">Head: <span className="font-medium">{dept.head}</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-gray-400" />
                  <a href={`mailto:${dept.email}`} className="text-blue-600 hover:text-[#003366] hover:underline">
                    {dept.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-gray-400" />
                  <span className="text-gray-700">{dept.phone}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-gray-400 mt-1" />
                  <span className="text-gray-600">{dept.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}