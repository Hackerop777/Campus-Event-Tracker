import { useState } from 'react';
import Navigation from './components/Navigation';
import AdminPortal from './components/AdminPortal';
import StudentDashboard from './components/StudentDashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('student');

  return (
    <div>
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'admin' ? <AdminPortal /> : <StudentDashboard />}
    </div>
  );
}

export default App;
