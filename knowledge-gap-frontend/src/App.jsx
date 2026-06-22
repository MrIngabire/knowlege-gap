import { Routes, Route, Navigate } from 'react-router-dom';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Student Portal (Pre-Seeded Prototype Scope)
import StudentDashboard from './pages/student/Dashboard';
import StudyPath from './pages/student/StudyPath';
import DiagnosticQuiz from './features/assessments/DiagnosticQuiz';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans tracking-wide">
      <Routes>
        {/* Public Entry */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dedicated Student Routes */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/study-path" element={<StudyPath />} />
        <Route path="/student/assessment" element={<DiagnosticQuiz />} />
        
        {/* Fallback 404 Route */}
        <Route path="*" element={
          <div className="flex flex-col h-screen items-center justify-center space-y-4">
            <h1 className="text-4xl font-extrabold text-blue-600">404</h1>
            <p className="text-lg text-gray-600">The requested academic route was not found.</p>
          </div>
        } />
      </Routes>
    </div>
  );
}