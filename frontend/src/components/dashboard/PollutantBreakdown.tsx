import { Card, CardContent, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getAqiColor } from '../../theme/theme';
import { useTranslation } from '../../hooks/useTranslation';

export default function PollutantBreakdown({ data }: { data?: any }) {
  const translatedTitle = useTranslation("🏭 POLLUTANT BREAKDOWN");
  
  const pollutants = data ? [
    { name: 'PM2.5', value: data.pm25 || 0, categoryAqiEquivalent: data.pm25 > 50 ? 150 : data.pm25 > 25 ? 85 : 40 },
    { name: 'PM10', value: data.pm10 || 0, categoryAqiEquivalent: data.pm10 > 100 ? 150 : data.pm10 > 50 ? 85 : 40 },
    { name: 'NO2', value: data.no2 || 0, categoryAqiEquivalent: data.no2 > 40 ? 150 : data.no2 > 20 ? 85 : 40 },
    { name: 'O3', value: data.o3 || 0, categoryAqiEquivalent: data.o3 > 100 ? 150 : data.o3 > 50 ? 85 : 40 },
    { name: 'CO', value: data.co || 0.8, categoryAqiEquivalent: 40 },
  ] : [];

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary">
          {translatedTitle}
        </Typography>
        <Box sx={{ width: '100%', height: 300, mt: 2 }}>
          <ResponsiveContainer>
            <BarChart data={pollutants} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" stroke="#7f8c8d" tick={{ fontSize: 12 }} />
              <YAxis dataKey="name" type="category" stroke="#7f8c8d" tick={{ fontSize: 12, fontWeight: 600 }} />
              <Tooltip 
                cursor={{ fill: '#f4f6f9' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                formatter={(value: number) => [`${value} μg/m³ (or ppm)`, 'Concentration']}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                {pollutants.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getAqiColor(entry.categoryAqiEquivalent)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
