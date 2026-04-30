import React from 'react';
import { Box, Typography, Container, Grid, Link as MuiLink } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useTranslation } from 'react-i18next';
import article1 from '../../assets/article_1.png';
import article2 from '../../assets/article_2.png';

const ArticlesSection = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ py: 10, bgcolor: '#1E1E1E' }}>
      <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
          <Typography variant="h3" sx={{ color: 'white', fontWeight: 700 }}>
            {t('articles.title')}
          </Typography>
          <MuiLink 
            href="#" 
            sx={{ 
              color: 'rgba(255,255,255,0.6)', 
              textDecoration: 'none', 
              display: 'flex', 
              alignItems: 'center',
              gap: 1,
              fontSize: '14px',
              '&:hover': { color: '#E6B91E' }
            }}
          >
            {t('articles.view_all')} <ArrowForwardIosIcon sx={{ fontSize: 12 }} />
          </MuiLink>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'relative', height: '400px', overflow: 'hidden' }}>
              <Box component="img" src={article1} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <Box sx={{ position: 'absolute', bottom: 30, left: 30 }}>
                <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                  {t('articles.item_title')}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={{ border: '1px solid #E6B91E', p: 4, width: '370px', height: '400px', display: 'flex', flexDirection: 'column' }}>
              <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', mb: 2 }}>
                {t('articles.date')}
              </Typography>
              <Typography variant="h5" sx={{ color: 'white', fontWeight: 700, mb: 3 }}>
                {t('articles.item_title')}
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, mb: 'auto' }}>
                {t('articles.item_desc')}
              </Typography>
              <MuiLink 
                sx={{ 
                  color: '#E6B91E', 
                  textDecoration: 'none', 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: 1,
                  fontWeight: 600,
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                {t('articles.learn_more')} <ArrowForwardIosIcon sx={{ fontSize: 12 }} />
              </MuiLink>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'relative', height: '400px', overflow: 'hidden' }}>
              <Box component="img" src={article2} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <Box sx={{ position: 'absolute', bottom: 30, left: 30 }}>
                <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                  {t('articles.item_title')}
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ArticlesSection;