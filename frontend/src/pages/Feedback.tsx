import { useState } from 'react';
import { Box, Typography, Card, CardContent, TextField, Button, CircularProgress } from '@mui/material';
import api from '../services/api';

export default function Feedback() {
  const [feedback, setFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const submitFeedback = async () => {
    if (!feedback.trim()) return;
    setIsSubmitting(true);
    try {
      await api.post('/feedback/', { message: feedback });
      setFeedback("");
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
        Submit Feedback
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>
        Help us improve AirQualityAI by sharing your thoughts or reporting issues.
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ p: 4 }}>
          <TextField 
            fullWidth 
            multiline 
            rows={6} 
            variant="outlined" 
            placeholder="Write your feedback, suggestions, or bug reports here..." 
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
            {isSubmitting ? <CircularProgress size={24} color="inherit" /> : (feedbackSuccess ? "Sent Successfully!" : "Submit Feedback")}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
