import React from 'react';
import { Box, Typography, Container, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import articleHero from '../../assets/article_hero.png';
import burjImg from '../../assets/1110x628.svg';

const ArticleSection = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ bgcolor: '#1E1E1E', color: 'white', pb: 10 }}>
      <Box 
        sx={{ 
          height: '80vh', 
          position: 'relative',
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${articleHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'flex-end',
          pb: 10
        }}
      >
        <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
          <Box>
            <Typography sx={{ color: 'white', fontSize: '18px', mb: 1 }}>{t('article.tag')}</Typography>
            <Typography variant="h1" sx={{ fontWeight: 700, fontSize: { xs: '3rem', md: '5rem' }, lineHeight: 1.1 }}>
              {t('article.title')} <br />
              <Box component="span" sx={{ color: '#E6B91E' }}>{t('article.title_accent')}</Box>
            </Typography>
          </Box>
        </Container>
      </Box>
      <Container maxWidth="md" sx={{ py: 10 }}>
        <Box sx={{ mb: 6 }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 4, lineHeight: 1.8 }}>
            {t('article.text1')}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 8, lineHeight: 1.8 }}>
            {t('article.text2')}
          </Typography>

          <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 4, lineHeight: 1.8 }}>
            {t('article.text1')}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 8, lineHeight: 1.8 }}>
            {t('article.text2')}
          </Typography>
        </Box>
        <Box 
          component="img" 
          src={burjImg} 
          sx={{ width: '100%', height: 'auto', mb: 10, borderRadius: 0 }} 
        />
        <Box sx={{ mb: 10 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 4 }}>{t('article.methods_title')}</Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 4, lineHeight: 1.8 }}>
            {t('article.methods_text1')}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 8, lineHeight: 1.8 }}>
            {t('article.methods_text2')}
          </Typography>
        </Box>
        <Box sx={{ border: '2px solid #E6B91E', p: 5, position: 'relative' }}>
          <Grid container spacing={3}>
            <Grid item>
              <Typography sx={{ color: '#E6B91E', fontSize: '40px', fontWeight: 900, lineHeight: 1 }}>”</Typography>
            </Grid>
            <Grid item xs>
              <Typography sx={{ fontSize: '20px', fontStyle: 'italic', mb: 4, lineHeight: 1.6 }}>
                {t('article.quote')}
              </Typography>
              <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{t('article.author')}</Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>{t('article.role')}</Typography>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default ArticleSection;