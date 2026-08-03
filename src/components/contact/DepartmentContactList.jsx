import React, { useState, useMemo } from 'react';
import { Building, User, Mail, Phone, MapPin, Search, X } from 'lucide-react';

export default function DepartmentContactList({ departments }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDepartments = useMemo(() => {
    if (!searchTerm.trim()) return departments;
    const term = searchTerm.toLowerCase().trim();
    return departments.filter(dept =>
      dept.name.toLowerCase().includes(term) ||
      dept.head.toLowerCase().includes(term) ||
      dept.description.toLowerCase().includes(term) ||
      dept.email.toLowerCase().includes(term) ||
      dept.location.toLowerCase().includes(term)
    );
  }, [departments, searchTerm]);

  const clearSearch = () => setSearchTerm('');

  if (departments.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
        <Building className="mx-auto text-gray-300" size={48} />
        <p className="text-gray-500 mt-3 font-medium">No departments found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <div className="relative">
          <input
            type="text"
            placeholder="Search departments by name, head, or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3.5 pl-12 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#0F4C81] focus:ring-4 focus:ring-[#0F4C81]/10 transition bg-white text-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          {searchTerm && (
            <button onClick={clearSearch} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition p-1">
              <X size={18} />
            </button>
          )}
        </div>
        {searchTerm && (
          <p className="mt-2 text-sm text-gray-600">
            Found <span className="font-semibold text-[#0F4C81]">{filteredDepartments.length}</span> department{filteredDepartments.length !== 1 ? 's' : ''}
            {filteredDepartments.length === 0 && ' - Try adjusting your search'}
          </p>
        )}
      </div>

      {/* Department Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {filteredDepartments.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-white rounded-2xl border border-gray-200">
            <Search className="mx-auto text-gray-300" size={48} />
            <p className="text-gray-500 mt-3 font-medium">No matching departments</p>
            <button onClick={clearSearch} className="mt-4 px-6 py-2 bg-[#0F4C81] text-white rounded-xl hover:bg-[#0F3D6B] transition text-sm">
              Clear Search
            </button>
          </div>
        ) : (
          filteredDepartments.map((dept) => (
            <div key={dept.id} className="group bg-white rounded-2xl border border-gray-200 p-5 md:p-6 hover:shadow-lg hover:-translate-y-1 transition">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#0F4C81]/10 text-[#0F4C81] flex-shrink-0 group-hover:scale-110 transition">
                  <Building size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[#17324D] group-hover:text-[#0F4C81] transition">{dept.name}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{dept.description}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm border-t border-gray-50 pt-4">
                <div className="flex items-center gap-2">
                  <User size={15} className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-700"><span className="font-medium">Head:</span> {dept.head}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={15} className="text-gray-400 flex-shrink-0" />
                  <a href={`mailto:${dept.email}`} className="text-blue-600 hover:text-[#0F4C81] hover:underline truncate transition">{dept.email}</a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={15} className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-700">{dept.phone}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={15} className="text-gray-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">{dept.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-4 pt-3 border-t border-gray-50">
                <a href={`mailto:${dept.email}`} className="px-4 py-1.5 bg-[#0F4C81] text-white text-sm rounded-lg hover:bg-[#0F3D6B] transition">Email</a>
                <a href={`tel:${dept.phone}`} className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition">Call</a>
              </div>
            </div>
          ))
        )}
      </div>

      {filteredDepartments.length > 0 && (
        <p className="text-center text-sm text-gray-500 pt-2">Showing {filteredDepartments.length} of {departments.length} departments</p>
      )}
    </div>
  );
}