import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// 1. These are in subfolders: src/components/Login/Login.jsx
import Login from './components/Login/Login.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';

// 2. These are direct files: src/components/Analytics.jsx
// Note: Ensure the 'A', 'R', and 'S' are Capitalized to match your explorer
import Analytics from './components/Analytic/Analytics.jsx'; 
import Reports from './components/Reports.jsx';
import Settings from './components/Setting/Settings.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;