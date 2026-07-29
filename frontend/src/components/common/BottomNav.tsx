import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { Dashboard, Map, DirectionsCar, HealthAndSafety, Notifications, Person } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from '../../hooks/useTranslation';

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const tHome = useTranslation("Home");
  const tMap = useTranslation("Map");
  const tRoutes = useTranslation("Routes");
  const tHealth = useTranslation("Health");
  const tAlerts = useTranslation("Alerts");
  const tProfile = useTranslation("Profile");

  return (
    <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }} elevation={3}>
      <BottomNavigation
        showLabels
        value={location.pathname}
        onChange={(_, newValue) => {
          navigate(newValue);
        }}
      >
        <BottomNavigationAction label={tHome} value="/dashboard" icon={<Dashboard />} />
        <BottomNavigationAction label={tMap} value="/map" icon={<Map />} />
        <BottomNavigationAction label={tRoutes} value="/routes" icon={<DirectionsCar />} />
        <BottomNavigationAction label={tHealth} value="/health" icon={<HealthAndSafety />} />
        <BottomNavigationAction label={tAlerts} value="/alerts" icon={<Notifications />} />
        <BottomNavigationAction label={tProfile} value="/profile" icon={<Person />} />
      </BottomNavigation>
    </Paper>
  );
}
