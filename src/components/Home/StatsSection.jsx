import React from 'react';
import { Box, Typography, Container, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

const StatsSection = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ bgcolor: '#252525', py: 6 }}>
      <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
        <Grid container spacing={4}>
          {['01', '02', '03'].map((id) => (
            <Grid item xs={12} md={4} key={id} sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Typography variant="h2" sx={{ color: '#E6B91E', fontWeight: 700, fontSize: '60px' }}>
                {id}
              </Typography>
              <Box>
                <Typography sx={{ fontWeight: 600, color: 'white' }}>{t(`stats.${id}.title`)}</Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>{t(`stats.${id}.desc`)}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default StatsSection;