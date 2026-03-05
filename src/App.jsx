import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Dashboard from './pages/Dashboard';
import ApplyLeave from './pages/ApplyLeave';
import MyLeaves from './pages/MyLeaves';
import CalendarView from './pages/Calendar';
import TimesheetEntry from './pages/TimesheetEntry';
import TimesheetHistory from './pages/TimesheetHistory';
import Approvals from './pages/Approvals';
import Settings from './pages/Settings';

import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/apply-leave" element={<ApplyLeave />} />
      <Route path="/my-leaves" element={<MyLeaves />} />
      <Route path="/calendar" element={<CalendarView />} />
      <Route path="/timesheet" element={<TimesheetEntry />} />
      <Route path="/timesheet-history" element={<TimesheetHistory />} />
      <Route path="/approvals" element={<Approvals />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<Dashboard />} />
    </Routes>
  );
};

export default App;
