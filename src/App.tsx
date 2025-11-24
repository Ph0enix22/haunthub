import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Mansion from './pages/Mansion';
import Rooms from './pages/Rooms';
import Login from './pages/Login';
import Register from './pages/Register';
import PhishingRoom from './pages/PhishingRoom';
import NetworkRoom from './pages/NetworkRoom';
import PasswordRoom from './pages/PasswordRoom';
import MalwareRoom from './pages/MalwareRoom';
import CryptoRoom from './pages/CryptoRoom';
import RedTeamRoom from './pages/RedTeamRoom';
import SocialEngRoom from './pages/SocialEngRoom';
import TerminalRoom from './pages/TerminalRoom';
import WebSecRoom from './pages/WebSecRoom';
import APISecRoom from './pages/APISecRoom';
import WirelessSecRoom from './pages/WirelessSecRoom';
import { HorrorTestPage } from './pages/HorrorTestPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen"
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/mansion" 
              element={
                <ProtectedRoute>
                  <Mansion />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/rooms" 
              element={
                <ProtectedRoute>
                  <Rooms />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/phishing" 
              element={
                <ProtectedRoute>
                  <PhishingRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/network" 
              element={
                <ProtectedRoute>
                  <NetworkRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/password" 
              element={
                <ProtectedRoute>
                  <PasswordRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/malware" 
              element={
                <ProtectedRoute>
                  <MalwareRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/crypto" 
              element={
                <ProtectedRoute>
                  <CryptoRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/redteam" 
              element={
                <ProtectedRoute>
                  <RedTeamRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/socialeng" 
              element={
                <ProtectedRoute>
                  <SocialEngRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/terminal" 
              element={
                <ProtectedRoute>
                  <TerminalRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/websec" 
              element={
                <ProtectedRoute>
                  <WebSecRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/apisec" 
              element={
                <ProtectedRoute>
                  <APISecRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/room/wireless" 
              element={
                <ProtectedRoute>
                  <WirelessSecRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/horror-test" 
              element={<HorrorTestPage />} 
            />
          </Routes>
        </motion.div>
      </Router>
    </AuthProvider>
  );
}

export default App;
