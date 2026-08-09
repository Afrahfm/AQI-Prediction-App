import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, TextField, Button, CircularProgress, IconButton } from '@mui/material';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';
import api from '../services/api';
import { useTranslation } from '../hooks/useTranslation';

const customIcons: {
  [index: string]: {
    icon: React.ReactElement;
    label: string;
  };
} = {
  1: { icon: <SentimentVeryDissatisfiedIcon color="error" fontSize="large" />, label: 'Very Dissatisfied' },
  2: { icon: <SentimentDissatisfiedIcon color="error" fontSize="large" />, label: 'Dissatisfied' },
  3: { icon: <SentimentSatisfiedIcon color="warning" fontSize="large" />, label: 'Neutral' },
  4: { icon: <SentimentSatisfiedAltIcon color="success" fontSize="large" />, label: 'Satisfied' },
  5: { icon: <SentimentVerySatisfiedIcon color="success" fontSize="large" />, label: 'Very Satisfied' },
};



export default function Feedback() {
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const tSubmitFeedback = useTranslation("Submit Feedback");
  const tHelpImprove = useTranslation("Help us improve AirQualityAI by sharing your thoughts or reporting issues.");
  const tRateExperience = useTranslation("How would you rate your experience?");
  const tPlaceholder = useTranslation("Write your feedback, suggestions, or bug reports here...");
  const tSentSuccess = useTranslation("Sent Successfully!");

  const submitFeedback = async () => {
    if (!feedback.trim()) return;
    setIsSubmitting(true);
    try {
      await api.post('/feedback/', { message: feedback, rating });
      setFeedback("");
      setRating(null);
      setFeedbackSuccess(true);
      setTimeout(() => setFeedbackSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to submit feedback", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.025em' }}>
        {tSubmitFeedback}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>
        {tHelpImprove}
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography component="legend" sx={{ mb: 2, fontWeight: 600, color: 'text.secondary' }}>{tRateExperience}</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
              {[1, 2, 3, 4, 5].map((val) => (
                <IconButton 
                  key={val} 
                  onClick={() => setRating(val)}
                  color={rating === val ? (val <= 2 ? "error" : val === 3 ? "warning" : "success") : "default"}
                  sx={{ 
                    opacity: rating === null || rating === val ? 1 : 0.4, 
                    transform: rating === val ? 'scale(1.2)' : 'scale(1)',
                    transition: 'all 0.2s'
                  }}
                >
                  {customIcons[val].icon}
                </IconButton>
              ))}
            </Box>
          </Box>
          <TextField 
            fullWidth 
            multiline 
            rows={6} 
            variant="outlined" 
            placeholder={tPlaceholder} 
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            sx={{ mb: 3 }}
          />
          <Button 
            variant="contained" 
            color="primary" 
            size="large"
            fullWidth 
            onClick={submitFeedback} 
            disabled={isSubmitting || !feedback.trim()}
            sx={{ py: 1.5, fontWeight: 700 }}
          >
            {isSubmitting ? <CircularProgress size={24} color="inherit" /> : (feedbackSuccess ? tSentSuccess : tSubmitFeedback)}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
