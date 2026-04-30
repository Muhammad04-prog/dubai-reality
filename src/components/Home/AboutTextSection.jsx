import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

const AboutTextSection = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ py: 10, bgcolor: '#1E1E1E' }}>
      <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
        <Grid container spacing={10}>
          <Grid item xs={12} md={6}>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, textAlign: 'justify' }}>
              {t('about_text.col1')}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, textAlign: 'justify' }}>
              {t('about_text.col2')}
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutTextSection;
