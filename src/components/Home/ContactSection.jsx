import React from 'react';
import { Box, Typography, Container, TextField, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import contactBg from '../../assets/contact_bg.png';

const ContactSection = () => {
  const { t } = useTranslation();

  return (
    <Box 
      sx={{ 
        py: 15, 
        position: 'relative',
        backgroundImage: `linear-gradient(rgba(230, 185, 30, 0.9), rgba(230, 185, 30, 0.9)), url(${contactBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        textAlign: 'center'
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h6" sx={{ color: 'black', fontWeight: 600, mb: 1 }}>
          {t('contact.question')}
        </Typography>
        <Typography variant="h2" sx={{ color: 'black', fontWeight: 800, mb: 6, fontSize: { xs: '3rem', md: '5rem' } }}>
          {t('contact.title')}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0, maxWidth: '600px', mx: 'auto' }}>
          <TextField 
            placeholder={t('contact.placeholder')}
            variant="outlined"
            fullWidth
            sx={{ 
              bgcolor: 'white',
              '& .MuiOutlinedInput-root': {
                borderRadius: 0,
                '& fieldset': { border: 'none' },
              }
            }}
          />
          <Button 
            variant="contained" 
            sx={{ 
              bgcolor: '#1E1E1E', 
              color: 'white', 
              borderRadius: 0, 
              px: 4,
              '&:hover': { bgcolor: '#000' }
            }}
          >
            {t('contact.button')}
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactSection;