import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, Polyline } from 'react-leaflet';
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

export default function AQIMap({ stations = [], routes, vehicleType = 'car' }: { stations?: any[], routes?: any, vehicleType?: string }) {
  const [actualPaths, setActualPaths] = useState<{green: [number, number][], shortest: [number, number][]}>({green: [], shortest: []});

  // Use dynamic coordinates if provided by geocoding
  const srcLat = routes?.srcCoords?.lat || 19.1136;
  const srcLng = routes?.srcCoords?.lng || 72.8697;
  const dstLat = routes?.dstCoords?.lat || 19.0600;
  const dstLng = routes?.dstCoords?.lng || 72.8596;

  const source: [number, number] = [srcLat, srcLng];
  const dest: [number, number] = [dstLat, dstLng];
  
  // Use routes center if available, otherwise use the first station's coordinates, or default to Mumbai
  const centerLat = routes ? ((srcLat + dstLat) / 2) : (stations && stations.length > 0 ? stations[0].lat : 19.0760);
  const centerLng = routes ? ((srcLng + dstLng) / 2) : (stations && stations.length > 0 ? stations[0].lng : 72.8777);
  
  useEffect(() => {
    if (!routes) return;
    
    // Fetch Mapbox Routes
    const fetchMapboxRoutes = async () => {
      const mapboxKey = import.meta.env.VITE_MAPBOX_API_KEY;
      if (!mapboxKey || mapboxKey === 'your_mapbox_public_key_here') return;
      
      let profile = 'driving';
      if (vehicleType === 'bike') profile = 'cycling';
      if (vehicleType === 'walk') profile = 'walking';
      
      try {
        const url = `https://api.mapbox.com/directions/v5/mapbox/${profile}/${srcLng},${srcLat};${dstLng},${dstLat}?alternatives=true&geometries=geojson&access_token=${mapboxKey}`;
        const res = await fetch(url);
        const data = await res.json();
        
        if (data.routes && data.routes.length > 0) {
            const parseGeom = (route: any) => route.geometry.coordinates.map((c: any) => [c[1], c[0]]);
            const shortest = parseGeom(data.routes[0]);
            const green = data.routes.length > 1 ? parseGeom(data.routes[1]) : shortest;
            
            setActualPaths({ green, shortest });
        }
      } catch (e) {
        console.error("Mapbox routing failed", e);
      }
    };
    fetchMapboxRoutes();
  }, [routes, srcLat, srcLng, dstLat, dstLng]);

  // Calculate mock intermediate points to curve the lines slightly (Fallback)
  const mockRoutePaths = {
    green: [source, [centerLat + 0.01, centerLng + 0.01], dest] as [number, number][],
    shortest: [source, dest] as [number, number][]
  };
  
  // Use actual Mapbox paths if fetched, else use mocks
  const routePaths = {
    green: actualPaths.green.length > 0 ? actualPaths.green : mockRoutePaths.green,
    shortest: actualPaths.shortest.length > 0 ? actualPaths.shortest : mockRoutePaths.shortest
  };

  return (
    <Box sx={{ height: '100%', width: '100%', position: 'relative' }}>
      <MapContainer 
        key={`${centerLat}-${centerLng}`}
        center={[centerLat, centerLng]} 
        zoom={routes ? 11 : 10} 
        style={{ height: '100%', width: '100%', zIndex: 1 }}
      >
        <MapFixer />
        <TileLayer
          attribution='&copy; <a href="https://www.mapbox.com/">Mapbox</a>'
          url={import.meta.env.VITE_MAPBOX_API_KEY && import.meta.env.VITE_MAPBOX_API_KEY !== 'your_mapbox_public_key_here' ? `https://api.mapbox.com/styles/v1/mapbox/dark-v11/tiles/256/{z}/{x}/{y}@2x?access_token=${import.meta.env.VITE_MAPBOX_API_KEY}` : (import.meta.env.VITE_MAP_TILES_URL || "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png")}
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

        {routes && routes.routes && (
          <>
            <Polyline positions={routePaths.green} color="#27ae60" weight={6} opacity={0.8} />
            <Polyline positions={routePaths.shortest} color="#2e86c1" weight={6} opacity={0.8} />
          </>
        )}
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
