import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthProvider } from './contexts/AuthContext';
import { SoundProvider } from './contexts/SoundContext';
import { UserProfileProvider } from './contexts/UserProfileContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import SoundToggle from './components/SoundToggle';
import ThemeToggle from './components/ThemeToggle';
import ThemeDebug from './components/ThemeDebug';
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
import ForensicsRoom from './pages/ForensicsRoom';
import { HorrorTestPage } from './pages/HorrorTestPage';
import EnhancedFeaturesDemo from './pages/EnhancedFeaturesDemo';
import GamesArcade from './pages/GamesArcade';
import MiniGamesWidget from './components/MiniGamesWidget';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <UserProfileProvider>
          <SoundProvider>
            <Router>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen"
          >
            {/* Theme Debug - Development only */}
            <ThemeDebug />
            
            {/* Theme Toggle - Available everywhere */}
            <ThemeToggle />
            
            {/* Sound Toggle - Available everywhere */}
            <SoundToggle />
            
            {/* Mini Games Widget - Available everywhere */}
            <MiniGamesWidget />
          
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
              path="/room/forensics" 
              element={
                <ProtectedRoute>
                  <ForensicsRoom />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/horror-test" 
              element={<HorrorTestPage />} 
            />
            <Route 
              path="/enhanced-features" 
              element={
                <ProtectedRoute>
                  <EnhancedFeaturesDemo />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/games" 
              element={
                <ProtectedRoute>
                  <GamesArcade />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </motion.div>
      </Router>
          </SoundProvider>
        </UserProfileProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
