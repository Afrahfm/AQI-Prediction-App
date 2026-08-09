import { useState, useContext, useEffect } from 'react';
import { Box, Typography, TextField, Button, Paper, Checkbox, FormControlLabel, Divider, MenuItem, FormGroup, FormControl, Select, Grid } from '@mui/material';
import Logo from '../components/common/Logo';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LanguageContext, LANGUAGES } from '../context/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import { motion } from 'framer-motion';

export default function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();
  const { language, setLanguage } = useContext(LanguageContext);
  
  // State for all required fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    password: '',
    language: language,
    healthSensitivity: 'medium',
    ageGroup: 'adult',
    conditions: [] as string[]
  });

  const tSubtitle = useTranslation("Create your Environmental Intelligence account");
  const tStep1 = useTranslation("Step 1: Personal Information");
  const tFullName = useTranslation("Full Name");
  const tEmail = useTranslation("Email Address");
  const tPhone = useTranslation("Phone Number");
  const tPrefLang = useTranslation("Preferred Language");
  const tLocation = useTranslation("Location (City/Area)");
  const tPassword = useTranslation("Password");
  const tStep2 = useTranslation("Step 2: Health Profile");
  const tHealthSens = useTranslation("Health Sensitivity Level");
  const tLow = useTranslation("Low");
  const tMedium = useTranslation("Medium");
  const tHigh = useTranslation("High");
  const tAgeGroup = useTranslation("Age Group");
  const tChild = useTranslation("Child");
  const tAdult = useTranslation("Adult");
  const tElderly = useTranslation("Elderly");
  const tPreExist = useTranslation("Pre-existing Conditions (Select all that apply):");
  const tTerms = useTranslation("I agree to the Terms & Conditions");
  const tCreating = useTranslation("Creating Account...");
  const tSignUp = useTranslation("Sign Up");
  const tAlready = useTranslation("Already have an account?");
  const tSignIn = useTranslation("Sign In");

  // Conditions
  const conditionsList = [
    useTranslation('Asthma'),
    useTranslation('Allergies'),
    useTranslation('Heart Disease'),
    useTranslation('Respiratory'),
    useTranslation('Sensitive to Pollution'),
    useTranslation('Lung Condition')
  ];
  const conditionsRaw = ['Asthma', 'Allergies', 'Heart Disease', 'Respiratory', 'Sensitive to Pollution', 'Lung Condition'];

  // Sync form language with context if it changes from top selector
  useEffect(() => {
    setFormData(prev => ({ ...prev, language }));
  }, [language]);

  const handleConditionChange = (condition: string) => {
    setFormData(prev => {
      if (prev.conditions.includes(condition)) {
        return { ...prev, conditions: prev.conditions.filter(c => c !== condition) };
      }
      return { ...prev, conditions: [...prev.conditions, condition] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await register(formData);
      // Set the globally preferred language to what they chose during registration
      setLanguage(formData.language);
      navigate('/dashboard'); // Changed to dashboard per requirements
    } catch (err) {
      console.error(err);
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
        style={{ width: '100%', maxWidth: 700 }}
      >
        <Paper sx={{ p: { xs: 3, sm: 4 }, width: '100%', borderRadius: 3, boxShadow: '0 16px 48px rgba(0,0,0,0.1)' }}>
          
          {/* Top right language selector integrated into the card for better mobile view */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <FormControl size="small" variant="outlined">
              <Select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  setFormData(prev => ({ ...prev, language: e.target.value }));
                }}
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
              <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>{tSubtitle}</Typography>
            </Box>
          </Box>
          
          <form onSubmit={handleSubmit}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>{tStep1}</Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label={tFullName} variant="outlined" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label={tEmail} type="email" variant="outlined" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label={tPhone} variant="outlined" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField select fullWidth label={tPrefLang} required value={formData.language} onChange={e => {
                  setFormData({...formData, language: e.target.value});
                  setLanguage(e.target.value);
                }}>
                  {LANGUAGES.map((lang) => (
                    <MenuItem key={lang.code} value={lang.code}>{lang.name}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label={tLocation} variant="outlined" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label={tPassword} type="password" variant="outlined" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
              </Grid>
            </Grid>
            
            <Divider sx={{ my: 3 }} />
            
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>{tStep2}</Typography>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField select fullWidth label={tHealthSens} required value={formData.healthSensitivity} onChange={e => setFormData({...formData, healthSensitivity: e.target.value})}>
                  <MenuItem value="low">{tLow}</MenuItem>
                  <MenuItem value="medium">{tMedium}</MenuItem>
                  <MenuItem value="high">{tHigh}</MenuItem>
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField select fullWidth label={tAgeGroup} required value={formData.ageGroup} onChange={e => setFormData({...formData, ageGroup: e.target.value})}>
                  <MenuItem value="child">{tChild}</MenuItem>
                  <MenuItem value="adult">{tAdult}</MenuItem>
                  <MenuItem value="elderly">{tElderly}</MenuItem>
                </TextField>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body2" gutterBottom>{tPreExist}</Typography>
                <FormGroup row>
                  {conditionsRaw.map((cond, index) => (
                    <FormControlLabel 
                      key={cond} 
                      control={<Checkbox checked={formData.conditions.includes(cond)} onChange={() => handleConditionChange(cond)} size="small" />} 
                      label={<Typography variant="body2">{conditionsList[index]}</Typography>} 
                      sx={{ width: { xs: '50%', sm: '33%' } }}
                    />
                  ))}
                </FormGroup>
              </Grid>
            </Grid>
            
            <Box sx={{ mt: 3, mb: 2 }}>
              <FormControlLabel 
                control={<Checkbox required size="small" />} 
                label={<Typography variant="body2">{tTerms}</Typography>} 
              />
            </Box>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button type="submit" fullWidth variant="contained" color="primary" size="large" sx={{ py: 1.5, mb: 3, borderRadius: 2, fontWeight: 600 }} disabled={isLoading}>
                {isLoading ? tCreating : tSignUp}
              </Button>
            </motion.div>

            <Typography align="center" variant="body2">
              {tAlready} <Link to="/login" style={{ color: '#2e86c1', textDecoration: 'none', fontWeight: 600 }}>{tSignIn}</Link>
            </Typography>
          </form>
        </Paper>
      </motion.div>
    </Box>
  );
}
