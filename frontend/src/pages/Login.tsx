import { useState, useContext } from 'react';
import { Box, Typography, TextField, Button, Paper, Checkbox, FormControlLabel, Divider, IconButton, InputAdornment, FormControl, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../components/common/Logo';
import { useAuth } from '../hooks/useAuth';
import { LanguageContext, LANGUAGES } from '../context/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { GoogleLogin } from '@react-oauth/google';
import api from '../services/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Forgot Password specific states
  const [forgotPasswordStep, setForgotPasswordStep] = useState<0 | 1 | 2 | 3>(0);
  const [resetEmail, setResetEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [forgotPasswordError, setForgotPasswordError] = useState('');

  const { login, handleAuthSuccess } = useAuth();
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
      navigate('/dashboard');
    } catch (err) {
      setError(tErrorInvalid);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      setIsLoading(true);
      const res = await api.post('/auth/google-login', { token: credentialResponse.credential });
      await handleAuthSuccess(res.data.access_token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || "Error signing in with Google.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPasswordInit = async () => {
    if (!resetEmail) {
      setForgotPasswordError("Please enter your email.");
      return;
    }
    setIsLoading(true);
    try {
      await api.post('/auth/forgot-password', { email: resetEmail });
      setForgotPasswordStep(2);
      setForgotPasswordError('');
    } catch (err: any) {
      setForgotPasswordError(err.response?.data?.detail || "Error initiating password reset.");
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
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Box sx={{ mb: 1 }}>
                <Logo size="large" />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>{tWelcome}</Typography>
              <Typography variant="body2" color="textSecondary">{tEnvPlatform}</Typography>
            </Box>
          </Box>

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
              <Typography variant="body2" color="primary" onClick={() => { setForgotPasswordStep(1); setForgotPasswordError(''); }} sx={{ cursor: 'pointer', fontWeight: 500, '&:hover': { textDecoration: 'underline' } }}>{tForgot}</Typography>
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

            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
              <Box sx={{ width: '100%' }}>
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => setError('Google Login Failed')}
                  useOneTap
                  theme="outline"
                  size="large"
                />
              </Box>
            </Box>

            <Typography align="center" variant="body2">
              {tDontHave} <Link to="/register" style={{ color: '#2e86c1', textDecoration: 'none', fontWeight: 600 }}>{tSignUp}</Link>
            </Typography>
          </form>
        </Paper>
      </motion.div>

      {/* Forgot Password Flow */}
      <Dialog open={forgotPasswordStep > 0} onClose={() => setForgotPasswordStep(0)} maxWidth="sm" fullWidth>
        {forgotPasswordStep === 1 && (
          <>
            <DialogTitle sx={{ fontWeight: 700 }}>Reset Password</DialogTitle>
            <DialogContent>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                Enter your registered email address and we'll send you a One-Time Password (OTP) to reset your password.
              </Typography>
              {forgotPasswordError && (
                <Typography color="error" variant="body2" sx={{ mb: 2, p: 1, bgcolor: '#fdf2f1', borderRadius: 1 }}>{forgotPasswordError}</Typography>
              )}
              <TextField
                fullWidth
                label="Email Address"
                variant="outlined"
                margin="normal"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                sx={{ mb: 1 }}
              />
            </DialogContent>
            <DialogActions sx={{ p: 2, pt: 0 }}>
              <Button onClick={() => setForgotPasswordStep(0)} sx={{ borderRadius: 2 }}>Cancel</Button>
              <Button variant="contained" disabled={isLoading} onClick={handleForgotPasswordInit} sx={{ borderRadius: 2 }}>
                {isLoading ? 'Sending...' : 'Send OTP'}
              </Button>
            </DialogActions>
          </>
        )}
        {forgotPasswordStep === 2 && (
          <>
            <DialogTitle sx={{ fontWeight: 700 }}>Verification Required</DialogTitle>
            <DialogContent>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                We've sent a one-time password to <strong>{resetEmail}</strong>. Please enter it below.
              </Typography>
              {forgotPasswordError && (
                <Typography color="error" variant="body2" sx={{ mb: 2, p: 1, bgcolor: '#fdf2f1', borderRadius: 1 }}>{forgotPasswordError}</Typography>
              )}
              <TextField
                fullWidth
                label="One-Time Password (OTP)"
                variant="outlined"
                margin="normal"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                sx={{ mb: 1 }}
              />
            </DialogContent>
            <DialogActions sx={{ p: 2, pt: 0 }}>
              <Button onClick={() => { setForgotPasswordStep(1); setForgotPasswordError(''); }} sx={{ borderRadius: 2 }}>Back</Button>
              <Button variant="contained" onClick={() => {
                if (otp.length < 4) setForgotPasswordError("Please enter a valid OTP.");
                else { setForgotPasswordStep(3); setForgotPasswordError(''); }
              }} sx={{ borderRadius: 2 }}>Verify</Button>
            </DialogActions>
          </>
        )}
        {forgotPasswordStep === 3 && (
          <>
            <DialogTitle sx={{ fontWeight: 700 }}>Set New Password</DialogTitle>
            <DialogContent>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                Please set a new password for your account.
              </Typography>
              {forgotPasswordError && (
                <Typography color="error" variant="body2" sx={{ mb: 2, p: 1, bgcolor: '#fdf2f1', borderRadius: 1 }}>{forgotPasswordError}</Typography>
              )}
              <TextField
                fullWidth
                label="New Password"
                type="password"
                variant="outlined"
                margin="dense"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                variant="outlined"
                margin="dense"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                sx={{ mb: 1 }}
              />
            </DialogContent>
            <DialogActions sx={{ p: 2, pt: 0 }}>
              <Button onClick={() => { setForgotPasswordStep(2); setForgotPasswordError(''); }} disabled={isLoading} sx={{ borderRadius: 2 }}>Back</Button>
              <Button variant="contained" disabled={isLoading} onClick={async () => {
                if (!newPassword || !confirmPassword) {
                  setForgotPasswordError("Please fill in both password fields.");
                  return;
                }
                if (newPassword !== confirmPassword) {
                  setForgotPasswordError("Passwords do not match.");
                  return;
                }
                setIsLoading(true);
                try {
                  const res = await api.post('/auth/forgot-password-verify', {
                    email: resetEmail,
                    otp,
                    new_password: newPassword
                  });
                  await handleAuthSuccess(res.data.access_token);
                  setForgotPasswordStep(0);
                  navigate('/dashboard');
                } catch (err: any) {
                  setForgotPasswordError(err.response?.data?.detail || "Error setting password.");
                } finally {
                  setIsLoading(false);
                }
              }} sx={{ borderRadius: 2 }}>{isLoading ? 'Completing...' : 'Complete & Sign In'}</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
