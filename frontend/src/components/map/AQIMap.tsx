import { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Box, Typography, Paper } from '@mui/material';
import { getAqiColor } from '../../theme/theme';

// Helper to fix Leaflet map rendering issues on some mounts
function MapFixer() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [map]);
  return null;
}

export default function AQIMap({ stations = [] }: { stations?: any[] }) {
  const center: [number, number] = [19.0760, 72.8777]; // Mumbai center

  return (
    <Box sx={{ height: '100%', width: '100%', position: 'relative' }}>
      <MapContainer 
        center={center} 
        zoom={11} 
        style={{ height: '100%', width: '100%', zIndex: 1 }}
      >
        <MapFixer />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url={import.meta.env.VITE_MAP_TILES_URL || "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"}
        />
        
        {stations.map((station: any, idx: number) => (
          <CircleMarker
            key={idx}
            center={[station.lat, station.lng]}
            radius={15}
            pathOptions={{ 
              fillColor: getAqiColor(station.aqi),
              fillOpacity: 0.7,
              color: '#000',
              weight: 1
            }}
          >
            <Popup>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{station.name}</Typography>
              <Typography variant="body2">AQI: {station.aqi}</Typography>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      {/* CPCB Style Map Legend Overlay */}
      <Paper sx={{ 
        position: 'absolute', 
        bottom: 20, 
        left: 20, 
        zIndex: 1000, 
        p: 1.5,
        backgroundColor: 'rgba(255, 255, 255, 0.9)'
      }}>
        <Typography variant="caption" sx={{ fontWeight: 'bold', display: 'block', mb: 1 }}>🎨 MAP LEGEND</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#00e400', mr: 1 }} /> <Typography variant="caption">Good (0-50)</Typography></Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ffff00', mr: 1 }} /> <Typography variant="caption">Satisfactory (51-100)</Typography></Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ff7e00', mr: 1 }} /> <Typography variant="caption">Moderate (101-200)</Typography></Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ff0000', mr: 1 }} /> <Typography variant="caption">Poor (201-300)</Typography></Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#8f3f97', mr: 1 }} /> <Typography variant="caption">Very Poor (301-400)</Typography></Box>
        <Box sx={{ display: 'flex', alignItems: 'center' }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#7e0023', mr: 1 }} /> <Typography variant="caption">Severe (401-500)</Typography></Box>
      </Paper>
    </Box>
  );
}
