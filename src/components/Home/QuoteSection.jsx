import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import { useTranslation } from 'react-i18next';

const QuoteSection = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ py: 10, bgcolor: '#1E1E1E' }}>
      <Container maxWidth="md">
        <Box sx={{ 
          border: '1px solid #E6B91E', 
          p: { xs: 4, md: 8 }, 
          textAlign: 'center',
          position: 'relative'
        }}>
          <Typography variant="h5" sx={{ color: 'white', fontStyle: 'italic', lineHeight: 1.6, mb: 4, fontWeight: 400 }}>
            {t('quote.text')}
          </Typography>
          <Typography variant="h6" sx={{ color: '#E6B91E', fontWeight: 600 }}>
            — {t('quote.author')}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default QuoteSection;