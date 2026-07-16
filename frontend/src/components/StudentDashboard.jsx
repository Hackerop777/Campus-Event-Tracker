import { useState, useEffect } from 'react';

export default function StudentDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    college_section: '',
    department: '',
    sub_department: '',
  });

  // Fetch events whenever filters change
  useEffect(() => {
    fetchEvents();
  }, [filters]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      // Build query string from filters
      const queryParams = new URLSearchParams();
      if (filters.college_section) queryParams.append('college_section', filters.college_section);
      if (filters.department) queryParams.append('department', filters.department);
      if (filters.sub_department) queryParams.append('sub_department', filters.sub_department);

      const response = await fetch(`http://127.0.0.1:8000/api/events?${queryParams}`);
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      // Reset lower-level filters when higher-level changes
      ...(key === 'college_section' ? { department: '', sub_department: '' } : {}),
      ...(key === 'department' ? { sub_department: '' } : {}),
    }));
  };

  const clearFilters = () => {
    setFilters({
      college_section: '',
      department: '',
      sub_department: '',
    });
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-light via-sky-mid to-sky-dark py-8 px-4 md:px-8">
      {/* Animated background shapes */}
      <div className="fixed top-10 right-10 w-24 h-24 bg-white/30 rounded-full blur-xl animate-bounce-slow"></div>
      <div className="fixed bottom-20 left-20 w-32 h-32 bg-cartoon-purple/20 rounded-full blur-2xl animate-pulse-soft"></div>

      <div className="max-w-7xl mx-auto animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white rounded-3xl p-6 shadow-lg mb-4 animate-pulse-soft">
            <span className="text-6xl">🎉</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Campus Events Hub
          </h1>
          <p className="text-gray-600 text-lg">Discover amazing events tailored for you!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filter Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 sticky top-6 border-4 border-white">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">🔍 Filters</h2>
                {(filters.college_section || filters.department || filters.sub_department) && (
                  <button 
                    onClick={clearFilters}
                    className="text-sm text-cartoon-blue hover:text-cartoon-purple font-semibold transition"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {/* College Section Filter */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    🏫 College Section
                  </label>
                  <select 
                    value={filters.college_section}
                    onChange={(e) => handleFilterChange('college_section', e.target.value)}
                    className="w-full p-3 border-2 border-sky-mid rounded-xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light cursor-pointer hover:border-cartoon-blue transition-all"
                  >
                    <option value="">All Sections</option>
                    <option value="Degree College">Degree College</option>
                    <option value="PG College">PG College</option>
                  </select>
                </div>

                {/* Department Filter */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    📚 Department
                  </label>
                  <select 
                    value={filters.department}
                    onChange={(e) => handleFilterChange('department', e.target.value)}
                    disabled={!filters.college_section}
                    className="w-full p-3 border-2 border-sky-mid rounded-xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light cursor-pointer hover:border-cartoon-blue transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">All Departments</option>
                    <option value="Science">Science</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts">Arts</option>
                  </select>
                </div>

                {/* Sub-Department Filter */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    🔬 Sub-Department
                  </label>
                  <select 
                    value={filters.sub_department}
                    onChange={(e) => handleFilterChange('sub_department', e.target.value)}
                    disabled={!filters.department}
                    className="w-full p-3 border-2 border-sky-mid rounded-xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light cursor-pointer hover:border-cartoon-blue transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">All Sub-Departments</option>
                    <option value="CS">CS</option>
                    <option value="Physics">Physics</option>
                    <option value="Finance">Finance</option>
                    <option value="Literature">Literature</option>
                  </select>
                </div>
              </div>

              {/* Active Filters Display */}
              {(filters.college_section || filters.department || filters.sub_department) && (
                <div className="mt-6 pt-6 border-t-2 border-sky-mid">
                  <p className="text-sm text-gray-600 font-semibold mb-2">Active Filters:</p>
                  <div className="flex flex-wrap gap-2">
                    {filters.college_section && (
                      <span className="px-3 py-1 bg-cartoon-blue text-white rounded-full text-sm font-semibold">
                        {filters.college_section}
                      </span>
                    )}
                    {filters.department && (
                      <span className="px-3 py-1 bg-cartoon-purple text-white rounded-full text-sm font-semibold">
                        {filters.department}
                      </span>
                    )}
                    {filters.sub_department && (
                      <span className="px-3 py-1 bg-pink-400 text-white rounded-full text-sm font-semibold">
                        {filters.sub_department}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Events Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-cartoon-blue border-t-transparent"></div>
              </div>
            ) : events.length === 0 ? (
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-12 text-center">
                <span className="text-6xl mb-4 block">🔍</span>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">No Events Found</h3>
                <p className="text-gray-600">Try adjusting your filters or check back later!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {events.map((event, index) => (
                  <div 
                    key={event.id}
                    className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 border-4 border-white hover:shadow-2xl transform hover:scale-105 transition-all animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Event Header */}
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-800 flex-1 mr-2">
                        {event.title}
                      </h3>
                      <span className="text-3xl">🎉</span>
                    </div>

                    {/* Event Details */}
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-gray-700">
                        <span className="mr-2">📅</span>
                        <span className="text-sm">{formatDate(event.date_time)}</span>
                      </div>
                      <div className="flex items-center text-gray-700">
                        <span className="mr-2">📍</span>
                        <span className="text-sm">{event.venue}</span>
                      </div>
                      <div className="flex items-center text-gray-700">
                        <span className="mr-2">🏛️</span>
                        <span className="text-sm">
                          {event.college_section} • {event.department} • {event.sub_department}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {event.description}
                    </p>

                    {/* Registration Button */}
                    <a 
                      href={event.registration_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-gradient-to-r from-cartoon-blue to-cartoon-purple text-white font-bold py-3 rounded-2xl text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                    >
                      Register Now 🚀
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
