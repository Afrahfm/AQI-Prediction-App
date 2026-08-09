import { Box, Typography } from '@mui/material';


interface LogoProps {
  size?: 'small' | 'normal' | 'large';
  showText?: boolean;
}

export default function Logo({ size = 'normal', showText = true }: LogoProps) {
  const iconSize = size === 'large' ? 48 : size === 'small' ? 24 : 32;
  const textSize = size === 'large' ? '2rem' : size === 'small' ? '1.1rem' : '1.4rem';

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: iconSize,
        height: iconSize,
        borderRadius: '50%',
        overflow: 'hidden',
        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)'
      }}>
        <img
          src="/Aeris A.png"
          alt="Aeris Logo"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Box>
      {showText && (
        <Typography
          component="div"
          sx={{
            fontWeight: 800,
            letterSpacing: '-0.5px',
            fontSize: textSize,
            background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          Aeris
        </Typography>
      )}
    </Box>
  );
}
