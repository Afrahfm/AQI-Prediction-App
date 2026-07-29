import { Card, CardContent, Typography, Box } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceArea } from 'recharts';
import { useTranslation } from '../../hooks/useTranslation';

export default function TrendChart({ data = [] }: { data?: any[] }) {
  const translatedTitle = useTranslation("📈 AQI TREND (24 Hours)");
  const translatedOverallAQI = useTranslation("Overall AQI");
  
  // Map the backend forecast data to what the chart expects
  const chartData = data.map((item: any) => {
    // Attempt to format time nicely if possible, or just use raw
    const timeObj = new Date(item.time);
    const timeLabel = isNaN(timeObj.getTime()) ? item.time : timeObj.toLocaleTimeString([], { hour: 'numeric', hour12: true });
    return {
      time: timeLabel,
      aqi: item.aqi || 0,
      pm25: item.pm25 || 0,
    };
  });

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary">
          {translatedTitle}
        </Typography>
        <Box sx={{ width: '100%', height: 300, mt: 2 }}>
          <ResponsiveContainer>
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
              <XAxis dataKey="time" stroke="#7f8c8d" tick={{ fontSize: 12 }} />
              <YAxis stroke="#7f8c8d" tick={{ fontSize: 12 }} domain={[0, 200]} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="top" height={36} />
              
              {/* CPCB AQI Background Zones */}
              <ReferenceArea y1={0} y2={50} fill="#00e400" fillOpacity={0.05} />
              <ReferenceArea y1={51} y2={100} fill="#ffff00" fillOpacity={0.05} />
              <ReferenceArea y1={101} y2={200} fill="#ff7e00" fillOpacity={0.05} />
              
              <Line 
                type="monotone" 
                dataKey="aqi" 
                name={translatedOverallAQI}
                stroke="#1a5276" 
                strokeWidth={3} 
                dot={{ r: 4, strokeWidth: 2 }} 
                activeDot={{ r: 6 }} 
              />
              <Line 
                type="monotone" 
                dataKey="pm25" 
                name="PM2.5"
                stroke="#e67e22" 
                strokeWidth={2} 
                strokeDasharray="5 5" 
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
