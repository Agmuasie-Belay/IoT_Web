import React, { useState, useMemo, useCallback } from 'react';
import { 
  Building, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Search, 
  X, 
  Filter,
  ChevronRight,
  ExternalLink,
  Clock,
  Award,
  Users,
  BookOpen,
  Calendar,
  Sparkles,
  ArrowUpRight,
  Briefcase,
  Layers
} from 'lucide-react';

// Department statistics badges
const DepartmentStats = ({ departments }) => {
  const totalFaculty = departments.reduce((acc, dept) => acc + (dept.facultyCount || 0), 0);
  const totalStudents = departments.reduce((acc, dept) => acc + (dept.studentCount || 0), 0);
  
  return (
    <div className="flex flex-wrap gap-4 mt-4">
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Users size={14} className="text-[#003366]" />
        <span>{departments.length} Departments</span>
      </div>
      {totalFaculty > 0 && (
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Award size={14} className="text-[#003366]" />
          <span>{totalFaculty} Faculty Members</span>
        </div>
      )}
      {totalStudents > 0 && (
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <BookOpen size={14} className="text-[#003366]" />
          <span>{totalStudents} Students</span>
        </div>
      )}
    </div>
  );
};

// Department card variants with colors
const departmentColors = {
  'Computer Science': 'from-blue-500 to-blue-600',
  'Software Engineering': 'from-indigo-500 to-indigo-600',
  'Electrical Engineering': 'from-yellow-500 to-yellow-600',
  'Mechanical Engineering': 'from-green-500 to-green-600',
  'Civil Engineering': 'from-red-500 to-red-600',
  'Biomedical Engineering': 'from-purple-500 to-purple-600',
  'default': 'from-[#003366] to-[#1a4a7a]'
};

const getDepartmentColor = (name) => {
  for (const [key, color] of Object.entries(departmentColors)) {
    if (name.includes(key)) return color;
  }
  return departmentColors.default;
};

export default function DepartmentContactList({ departments }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [activeCard, setActiveCard] = useState(null);

  // Extract unique categories from departments
  const categories = useMemo(() => {
    const cats = ['all', ...new Set(departments.map(dept => dept.category || 'General'))];
    return cats;
  }, [departments]);

  // Filter and search logic
  const filteredDepartments = useMemo(() => {
    let filtered = departments;
    
    // Apply search
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(dept =>
        dept.name.toLowerCase().includes(term) ||
        dept.head.toLowerCase().includes(term) ||
        dept.description.toLowerCase().includes(term) ||
        dept.email.toLowerCase().includes(term) ||
        dept.location.toLowerCase().includes(term) ||
        (dept.specialties && dept.specialties.some(s => s.toLowerCase().includes(term)))
      );
    }
    
    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(dept => 
        (dept.category || 'General') === selectedCategory
      );
    }
    
    return filtered;
  }, [departments, searchTerm, selectedCategory]);

  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchTerm('');
    setActiveCard(null);
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedCategory('all');
    setSearchTerm('');
    setActiveCard(null);
  }, []);

  if (departments.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100">
        <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Building className="text-gray-300" size={40} />
        </div>
        <p className="text-gray-500 font-medium">No departments found</p>
        <p className="text-sm text-gray-400 mt-1">Please check back later</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Enhanced Search & Filter Bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search by name, head, specialty, or location..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full px-5 py-3.5 pl-12 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#003366] focus:ring-4 focus:ring-[#003366]/10 transition-all duration-300 bg-gray-50 hover:bg-white"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#003366] transition-colors duration-300" size={20} />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-300 p-1 hover:bg-gray-100 rounded-lg"
                >
                  <X size={18} />
                </button>
              )}
            </div>
            
            {/* Search Results Count */}
            {searchTerm && (
              <div className="mt-2 flex items-center gap-2 text-sm">
                <span className="text-gray-600">
                  Found <span className="font-semibold text-[#003366]">{filteredDepartments.length}</span> department{filteredDepartments.length !== 1 ? 's' : ''}
                </span>
                {filteredDepartments.length === 0 && (
                  <span className="text-amber-600">- Try adjusting your search</span>
                )}
              </div>
            )}
          </div>

          {/* Category Filter */}
          {categories.length > 1 && (
            <div className="flex items-center gap-2 flex-wrap">
              <Filter size={18} className="text-gray-400 hidden sm:block" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#003366] focus:ring-4 focus:ring-[#003366]/10 transition-all duration-300 bg-gray-50 hover:bg-white appearance-none cursor-pointer min-w-[140px]"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? '📋 All Departments' : cat}
                  </option>
                ))}
              </select>
              
              {(selectedCategory !== 'all' || searchTerm) && (
                <button
                  onClick={clearFilters}
                  className="px-4 py-3 text-sm text-[#003366] hover:bg-[#003366]/5 rounded-xl transition-colors duration-300 font-medium"
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl flex-shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2 rounded-lg transition-all duration-300 text-sm font-medium ${
                viewMode === 'grid' 
                  ? 'bg-white shadow-sm text-[#003366]' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Layers size={16} className="inline mr-1" />
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 rounded-lg transition-all duration-300 text-sm font-medium ${
                viewMode === 'list' 
                  ? 'bg-white shadow-sm text-[#003366]' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Briefcase size={16} className="inline mr-1" />
              List
            </button>
          </div>
        </div>

        {/* Department Stats */}
        <DepartmentStats departments={filteredDepartments} />
      </div>

      {/* Department Grid/List */}
      <div className={`grid ${
        viewMode === 'grid' 
          ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
          : 'grid-cols-1'
      } gap-6`}>
        {filteredDepartments.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100">
            <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-300" size={40} />
            </div>
            <p className="text-gray-500 font-medium">No departments match your search</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your filters</p>
            <button
              onClick={clearFilters}
              className="mt-4 px-6 py-2 bg-[#003366] text-white rounded-xl hover:bg-[#002244] transition-colors duration-300"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          filteredDepartments.map((dept, index) => {
            const colorGradient = getDepartmentColor(dept.name);
            const isActive = activeCard === dept.id;
            
            return (
              <div
                key={dept.id}
                className={`group relative bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-500 ${
                  isActive 
                    ? 'shadow-2xl -translate-y-1' 
                    : 'shadow-sm hover:shadow-xl hover:-translate-y-1'
                } ${viewMode === 'list' ? 'flex flex-col md:flex-row' : ''}`}
                onMouseEnter={() => setActiveCard(dept.id)}
                onMouseLeave={() => setActiveCard(null)}
              >
                {/* Color accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colorGradient} transition-all duration-500 ${
                  isActive ? 'h-1.5' : 'h-1'
                }`}></div>

                {/* Department content */}
                <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${colorGradient} text-white flex-shrink-0 transition-all duration-300 group-hover:scale-110`}>
                      <Building size={22} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-[#003366] group-hover:text-[#002244] transition duration-300 text-lg leading-tight">
                          {dept.name}
                        </h3>
                        <Sparkles size={14} className="text-[#003366]/30 group-hover:text-[#003366] transition-colors duration-300 flex-shrink-0 mt-1" />
                      </div>
                      <p className="text-sm text-gray-500 mt-1 leading-relaxed">{dept.description}</p>
                      
                      {/* Specialties tags */}
                      {dept.specialties && dept.specialties.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {dept.specialties.slice(0, 3).map((specialty, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                              {specialty}
                            </span>
                          ))}
                          {dept.specialties.length > 3 && (
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-400 text-xs rounded-full">
                              +{dept.specialties.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Department details */}
                  <div className="mt-4 space-y-2.5 text-sm border-t border-gray-50 pt-4">
                    <div className="flex items-center gap-2 hover:text-[#003366] transition duration-200 group/item">
                      <User size={15} className="text-gray-400 flex-shrink-0 group-hover/item:text-[#003366]" />
                      <span className="text-gray-700">
                        <span className="font-medium">Head:</span> {dept.head}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 hover:text-[#003366] transition duration-200 group/item">
                      <Mail size={15} className="text-gray-400 flex-shrink-0 group-hover/item:text-[#003366]" />
                      <a 
                        href={`mailto:${dept.email}`} 
                        className="text-blue-600 hover:text-[#003366] hover:underline transition duration-200 truncate"
                      >
                        {dept.email}
                      </a>
                    </div>
                    
                    <div className="flex items-center gap-2 hover:text-[#003366] transition duration-200 group/item">
                      <Phone size={15} className="text-gray-400 flex-shrink-0 group-hover/item:text-[#003366]" />
                      <span className="text-gray-700">{dept.phone}</span>
                    </div>
                    
                    <div className="flex items-start gap-2 hover:text-[#003366] transition duration-200 group/item">
                      <MapPin size={15} className="text-gray-400 flex-shrink-0 mt-0.5 group-hover/item:text-[#003366]" />
                      <span className="text-gray-600 text-xs">{dept.location}</span>
                    </div>

                    {/* Faculty & Student counts */}
                    {(dept.facultyCount || dept.studentCount) && (
                      <div className="flex items-center gap-4 mt-2 pt-2 border-t border-gray-50">
                        {dept.facultyCount && (
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Users size={12} className="text-[#003366]" />
                            <span>{dept.facultyCount} Faculty</span>
                          </div>
                        )}
                        {dept.studentCount && (
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <BookOpen size={12} className="text-[#003366]" />
                            <span>{dept.studentCount} Students</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Quick action buttons */}
                  <div className="flex items-center gap-3 mt-4 pt-3 border-t border-gray-50">
                    <a
                      href={`mailto:${dept.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#003366] text-white text-xs rounded-lg hover:bg-[#002244] transition duration-300"
                    >
                      <Mail size={13} />
                      Email
                    </a>
                    <a
                      href={`tel:${dept.phone}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 text-xs rounded-lg hover:bg-gray-200 transition duration-300"
                    >
                      <Phone size={13} />
                      Call
                    </a>
                    <button
                      className="ml-auto text-gray-400 hover:text-[#003366] transition duration-300"
                      onClick={() => {
                        // Expand/collapse or navigate to department detail
                        console.log('View department:', dept.name);
                      }}
                    >
                      <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer with additional info */}
      {filteredDepartments.length > 0 && (
        <div className="text-center text-sm text-gray-500 pt-4 border-t border-gray-100">
          <p>
            Showing {filteredDepartments.length} of {departments.length} departments
            {searchTerm && ` • Filtered by "${searchTerm}"`}
            {selectedCategory !== 'all' && ` • Category: ${selectedCategory}`}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Click on any department card for more details
          </p>
        </div>
      )}
    </div>
  );
}