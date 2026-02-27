import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard'; // Import the new component
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing/Login Page */}
        <Route path="/" element={<div className="login-theme"><Login /></div>} />
        
        {/* Dashboard Page */}
        <Route path="/dashboard" element={<div className="dashboard-theme"><Dashboard /></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;