export default function Navigation({ currentPage, setCurrentPage }) {
  return (
    <nav className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b-4 border-sky-mid">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🎓</span>
            <span className="text-2xl font-bold text-gray-800">Campus Event Central</span>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={() => setCurrentPage('student')}
              className={`px-6 py-3 rounded-2xl font-bold transition-all transform hover:scale-105 ${
                currentPage === 'student'
                  ? 'bg-gradient-to-r from-cartoon-blue to-cartoon-purple text-white shadow-lg'
                  : 'bg-sky-light text-gray-700 hover:bg-sky-mid'
              }`}
            >
              📚 Student Dashboard
            </button>
            <button
              onClick={() => setCurrentPage('admin')}
              className={`px-6 py-3 rounded-2xl font-bold transition-all transform hover:scale-105 ${
                currentPage === 'admin'
                  ? 'bg-gradient-to-r from-cartoon-blue to-cartoon-purple text-white shadow-lg'
                  : 'bg-sky-light text-gray-700 hover:bg-sky-mid'
              }`}
            >
              ⚙️ Admin Portal
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
