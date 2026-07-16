import { useState } from 'react';

export default function AdminPortal() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    college_section: 'Degree College',
    department: 'Science',
    sub_department: 'CS',
    venue: '',
    date_time: '',
    registration_link: '',
  });
  
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await fetch('http://127.0.0.1:8000/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('✅ Event created successfully!');
        setFormData({
          title: '', description: '', college_section: 'Degree College',
          department: 'Science', sub_department: 'CS', venue: '',
          date_time: '', registration_link: '',
        });
      } else {
        setMessage('❌ Error creating event.');
      }
    } catch (error) {
      setMessage('❌ Network error. Is the backend running?');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-light via-sky-mid to-sky-dark py-8 px-4 md:px-8">
      {/* Animated floating shapes for cartoonish effect */}
      <div className="fixed top-10 left-10 w-20 h-20 bg-white/30 rounded-full blur-xl animate-bounce-slow"></div>
      <div className="fixed bottom-20 right-20 w-32 h-32 bg-cartoon-purple/20 rounded-full blur-2xl animate-pulse-soft"></div>
      <div className="fixed top-1/2 left-1/4 w-16 h-16 bg-cartoon-blue/30 rounded-full blur-lg animate-bounce-slow"></div>

      <div className="max-w-3xl mx-auto animate-slide-up">
        {/* Header with cartoonish icon */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white rounded-3xl p-6 shadow-lg mb-4 animate-pulse-soft">
            <svg className="w-16 h-16 text-cartoon-blue mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Create New Event 🎉
          </h1>
          <p className="text-gray-600 text-lg">Fill in the details to publish your campus event</p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-10 border-4 border-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="group">
              <label className="block text-gray-700 font-semibold mb-2 text-lg">
                📝 Event Title
              </label>
              <input 
                type="text" 
                name="title" 
                placeholder="e.g., National Web-Dev Hackathon" 
                value={formData.title} 
                onChange={handleChange} 
                required 
                className="w-full p-4 border-2 border-sky-mid rounded-2xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light text-lg hover:border-cartoon-blue transition-all"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-lg">
                📋 Description
              </label>
              <textarea 
                name="description" 
                placeholder="Describe your event..." 
                value={formData.description} 
                onChange={handleChange} 
                required 
                className="w-full p-4 border-2 border-sky-mid rounded-2xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light text-lg h-32 resize-none hover:border-cartoon-blue transition-all"
              />
            </div>

            {/* Three Dropdowns - Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  🏫 College Section
                </label>
                <select 
                  name="college_section" 
                  value={formData.college_section} 
                  onChange={handleChange} 
                  className="w-full p-3 border-2 border-sky-mid rounded-xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light hover:border-cartoon-blue transition-all cursor-pointer"
                >
                  <option>Degree College</option>
                  <option>PG College</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                   Department
                </label>
                <select 
                  name="department" 
                  value={formData.department} 
                  onChange={handleChange} 
                  className="w-full p-3 border-2 border-sky-mid rounded-xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light hover:border-cartoon-blue transition-all cursor-pointer"
                >
                  <option>Science</option>
                  <option>Commerce</option>
                  <option>Arts</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  🔬 Sub-Department
                </label>
                <select 
                  name="sub_department" 
                  value={formData.sub_department} 
                  onChange={handleChange} 
                  className="w-full p-3 border-2 border-sky-mid rounded-xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light hover:border-cartoon-blue transition-all cursor-pointer"
                >
                  <option>CS</option>
                  <option>Physics</option>
                  <option>Finance</option>
                  <option>Literature</option>
                </select>
              </div>
            </div>

            {/* Venue */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-lg">
                📍 Venue
              </label>
              <input 
                type="text" 
                name="venue" 
                placeholder="e.g., Main Auditorium or Online" 
                value={formData.venue} 
                onChange={handleChange} 
                required 
                className="w-full p-4 border-2 border-sky-mid rounded-2xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light text-lg hover:border-cartoon-blue transition-all"
              />
            </div>

            {/* Date/Time */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-lg">
                📅 Date & Time
              </label>
              <input 
                type="datetime-local" 
                name="date_time" 
                value={formData.date_time} 
                onChange={handleChange} 
                required 
                className="w-full p-4 border-2 border-sky-mid rounded-2xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light text-lg hover:border-cartoon-blue transition-all"
              />
            </div>

            {/* Registration Link */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-lg">
                🔗 Registration Link
              </label>
              <input 
                type="url" 
                name="registration_link" 
                placeholder="https://forms.google.com/..." 
                value={formData.registration_link} 
                onChange={handleChange} 
                required 
                className="w-full p-4 border-2 border-sky-mid rounded-2xl focus:border-cartoon-blue focus:outline-none focus:ring-4 focus:ring-sky-light text-lg hover:border-cartoon-blue transition-all"
              />
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-cartoon-blue to-cartoon-purple text-white font-bold py-4 rounded-2xl text-xl shadow-lg hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Publishing...
                </span>
              ) : (
                '🚀 Publish Event'
              )}
            </button>
          </form>

          {/* Success/Error Message */}
          {message && (
            <div className={`mt-6 p-4 rounded-2xl text-center font-semibold text-lg animate-fade-in ${
              message.includes('✅') 
                ? 'bg-green-100 text-green-800 border-2 border-green-300' 
                : 'bg-red-100 text-red-800 border-2 border-red-300'
            }`}>
              {message}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600">
          <p className="text-sm">💡 Tip: Double-check all details before publishing!</p>
        </div>
      </div>
    </div>
  );
}
