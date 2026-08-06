import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { CssBaseline, Box, useMediaQuery } from '@mui/material';
import { useState } from 'react';

// Theme
import { CustomThemeProvider } from './theme/ThemeContext';

// Context & Auth
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Map from './pages/Map';
import RoutePlanner from './pages/RoutePlanner';
import HealthDashboard from './pages/HealthDashboard';
import Alerts from './pages/Alerts';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminPanel from './pages/AdminPanel';
import Feedback from './pages/Feedback';

// Layout Components
import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import BottomNav from './components/common/BottomNav';

// Layout Wrapper for Dashboard Pages
function DashboardLayout() {
  const isMobile = useMediaQuery('(max-width:600px)'); 
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <Header />
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden', bgcolor: 'background.default' }}>
        {/* Sidebar for desktop/tablet */}
        {!isMobile && (
          <Box sx={{ flexShrink: 0 }}>
            <Sidebar isCollapsed={isSidebarCollapsed} setIsCollapsed={setIsSidebarCollapsed} />
          </Box>
        )}
        
        <Box component="main" sx={{ flexGrow: 1, overflowY: 'auto', p: { xs: 2, md: 3 }, pb: { xs: 8, sm: 3 } }}>
          <Box sx={{ maxWidth: 1280, margin: '0 auto' }}>
            <Outlet />
          </Box>
        </Box>
      </Box>
      
      {/* BottomNav for mobile */}
      {isMobile && <BottomNav />}
    </Box>
  );
}

import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <CustomThemeProvider>
          <CssBaseline />
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected Dashboard Routes */}
              <Route 
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/dashboard" element={<Home />} />
                <Route path="/map" element={<Map />} />
                <Route path="/routes" element={<RoutePlanner />} />
                <Route path="/health" element={<HealthDashboard />} />
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/feedback" element={<Feedback />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/admin" element={
                  <ProtectedRoute>
                    <AdminPanel />
                  </ProtectedRoute>
                } />
              </Route>
              
              {/* Default Route */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Router>
        </CustomThemeProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
