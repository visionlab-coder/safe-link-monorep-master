console.log("App.tsx is running!");
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import WorkerFeed from './pages/WorkerFeed';
import DesignHub from './pages/DesignHub';
import RealTimeChat from './pages/RealTimeChat';
import CommandCenter from './pages/CommandCenter';
import EmergencyAlert from './pages/EmergencyAlert';
import EmergencyBillboard1 from './pages/EmergencyBillboard1';
import EmergencyBillboard2 from './pages/EmergencyBillboard2';
import LanguageSelection from './pages/LanguageSelection';
import ManagerChat from './pages/ManagerChat';
import RoleSelection from './pages/RoleSelection';
import ManagerBroadcast from './pages/ManagerBroadcast';
import ManagerBroadcastDark from './pages/ManagerBroadcastDark';
import SafetyAcknowledgement from './pages/SafetyAcknowledgement';
import { UserProvider } from './context/UserContext';
// import MainLayout from './components/MainLayout';

import Landing from './pages/Landing';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import WorkerPage from './pages/WorkerPage';

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/worker" element={<WorkerFeed />} />
          <Route path="/role-selection" element={<RoleSelection />} />
          
          {/* Worker Flow Routes */}
          <Route path="/worker-feed" element={<WorkerFeed />} />
          <Route path="/safety-acknowledgement" element={<SafetyAcknowledgement />} />
          <Route path="/real-time-chat" element={<RealTimeChat />} />
          
          {/* Manager Flow Routes */}
          <Route path="/manager-broadcast" element={<ManagerBroadcast />} />
          <Route path="/manager-broadcast-dark" element={<ManagerBroadcastDark />} />
          <Route path="/command-center" element={<CommandCenter />} />
          <Route path="/manager-chat" element={<ManagerChat />} />
          
          {/* Shared / Utility Routes */}
          <Route path="/design-hub" element={<DesignHub />} />
          <Route path="/emergency-alert" element={<EmergencyAlert />} />
          <Route path="/emergency-billboard-1" element={<EmergencyBillboard1 />} />
          <Route path="/emergency-billboard-2" element={<EmergencyBillboard2 />} />
          <Route path="/language-selection" element={<LanguageSelection />} />
          
          {/* Dev Dashboard (Hidden) */}
          <Route path="/dev-dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
