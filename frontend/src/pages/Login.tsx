import { useState, useContext } from 'react';
import { Box, Typography, TextField, Button, Paper, Checkbox, FormControlLabel, Divider, IconButton, InputAdornment, FormControl, Select, MenuItem } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LanguageContext, LANGUAGES } from '../context/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import { Visibility, VisibilityOff, Google, Facebook, Apple } from '@mui/icons-material';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { language, setLanguage } = useContext(LanguageContext);
  const navigate = useNavigate();

  const tEnvPlatform = useTranslation("Environmental Intelligence Platform");
  const tWelcome = useTranslation("Welcome Back");
  const tEmail = useTranslation("Email Address");
  const tPassword = useTranslation("Password");
  const tRemember = useTranslation("Remember Me");
  const tForgot = useTranslation("Forgot Password?");
  const tSignIn = useTranslation("Sign In");
  const tSigningIn = useTranslation("Signing In...");
  const tDemoCreds = useTranslation("Demo credentials note: any email/password works");
  const tOrContinue = useTranslation("or continue with");
  const tDontHave = useTranslation("Don't have an account?");
  const tSignUp = useTranslation("Sign Up");
  const tErrorFill = useTranslation("Please fill in all fields");
  const tErrorInvalid = useTranslation("Invalid email or password");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError(tErrorFill);
      return;
    }
    
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(tErrorInvalid);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 2 }}>
      
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ width: '100%', maxWidth: 450 }}
      >
        <Paper sx={{ p: { xs: 3, sm: 4 }, width: '100%', borderRadius: 3, boxShadow: '0 16px 48px rgba(0,0,0,0.1)' }}>
          
          {/* Top right language selector integrated into the card for better mobile view */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <FormControl size="small" variant="outlined">
              <Select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                sx={{ bgcolor: 'background.paper', borderRadius: 2, minWidth: 120, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
              >
                {LANGUAGES.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code}>{lang.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
              <Typography variant="h4" color="primary" sx={{ fontWeight: 800, mb: 1 }}>🌍 AirQualityAI</Typography>
            </motion.div>
            <Typography variant="body2" color="textSecondary">{tEnvPlatform}</Typography>
          </Box>

          <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>{tWelcome}</Typography>
          
          {error && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
              <Typography color="error" variant="body2" sx={{ mb: 2, p: 1.5, bgcolor: '#fdf2f1', borderRadius: 1, border: '1px solid #f8d7da' }}>
                {error}
              </Typography>
            </motion.div>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label={tEmail}
              variant="outlined"
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              fullWidth
              label={tPassword}
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }
              }}
            />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1, mb: 2 }}>
              <FormControlLabel control={<Checkbox size="small" />} label={<Typography variant="body2">{tRemember}</Typography>} />
              <Typography variant="body2" color="primary" sx={{ cursor: 'pointer', fontWeight: 500, '&:hover': { textDecoration: 'underline' } }}>{tForgot}</Typography>
            </Box>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button type="submit" fullWidth variant="contained" color="primary" size="large" sx={{ py: 1.5, mb: 1, borderRadius: 2, fontWeight: 600 }} disabled={isLoading}>
                {isLoading ? tSigningIn : tSignIn}
              </Button>
            </motion.div>

            <Typography align="center" variant="caption" color="textSecondary" sx={{ display: 'block', mb: 3, mt: 1 }}>
              {tDemoCreds}
            </Typography>

            <Divider sx={{ mb: 3 }}><Typography variant="body2" color="textSecondary">{tOrContinue}</Typography></Divider>

            <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
              <motion.div whileHover={{ y: -2 }} style={{ width: '100%' }}>
                <Button fullWidth variant="outlined" startIcon={<Google />} sx={{ color: '#db4437', borderColor: '#db4437', borderRadius: 2 }}>Google</Button>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} style={{ width: '100%' }}>
                <Button fullWidth variant="outlined" startIcon={<Facebook />} sx={{ color: '#4267B2', borderColor: '#4267B2', borderRadius: 2 }}>Facebook</Button>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} style={{ width: '100%' }}>
                <Button fullWidth variant="outlined" startIcon={<Apple />} sx={{ color: '#000', borderColor: '#000', borderRadius: 2 }}>Apple</Button>
              </motion.div>
            </Box>

            <Typography align="center" variant="body2">
              {tDontHave} <Link to="/register" style={{ color: '#2e86c1', textDecoration: 'none', fontWeight: 600 }}>{tSignUp}</Link>
            </Typography>
          </form>
        </Paper>
      </motion.div>
    </Box>
  );
}
