import React from 'react';
import { Box, Typography, Container, IconButton } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { useTranslation } from 'react-i18next';
import videoThumb from '../../assets/expertise_video.png';

const ExpertiseSection = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ bgcolor: '#252525', py: 10 }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="caption" sx={{ color: '#E6B91E', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
            {t('expertise.label')}
          </Typography>
          <Typography variant="h2" sx={{ color: 'white', fontWeight: 700, mt: 2, mb: 4, fontSize: { xs: '2.5rem', md: '4rem' }, lineHeight: 1.2 }}>
            {t('expertise.title')}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', maxWidth: '800px', mx: 'auto', lineHeight: 1.8 }}>
            {t('expertise.description')}
          </Typography>
        </Box>

        <Box sx={{ position: 'relative', width: '100%', borderRadius: 0, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
          <Box
            component="img"
            src={videoThumb}
            alt="Dubai View"
            sx={{ width: '100%', display: 'block', height: 'auto' }}
          />
          <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'rgba(0,0,0,0.2)' }}>
            <IconButton 
              sx={{ 
                bgcolor: '#E6B91E', 
                color: 'black', 
                width: 80, 
                height: 80,
                '&:hover': { bgcolor: '#f0c32d' }
              }}
            >
              <PlayArrowIcon sx={{ fontSize: 40 }} />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ExpertiseSection;
