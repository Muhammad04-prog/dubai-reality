import React from 'react';
import { Box, Typography, Container, Grid, Button, Link as MuiLink } from '@mui/material';
import { useTranslation } from 'react-i18next';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const Footer = () => {
  const { t } = useTranslation();

  const footerLinks = {
    buy: ['Apartment in Dubai', 'House in Dubai', 'Apartments in Dubai', 'Loft in Dubai', 'Penthouse in Dubai', 'Villa in Dubai'],
    services: ['Property management in Dubai, UAE', 'Sell property in Dubai, UAE', 'Rent property in Dubai, UAE', 'Investments in Dubai, UAE', 'Real estate for cryptocurrency in Dubai', 'Moving to Dubai, UAE'],
    information: ['Video', 'Podcasts', 'Laws', 'Questions and answers', 'Books', 'Articles'],
    about_company: ['Jobs', 'Story', 'Licenses', 'Why are we', 'Real estate agency']
  };

  return (
    <Box sx={{ bgcolor: '#1E1E1E', color: 'white', pt: 10, mx: 10 }}>
      <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 10 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', color: 'white', border: '2px solid #E6B91E', p: '4px 12px' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: 1 }}>
              DubaiRealty
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '10px', color: '#E6B91E' }}>
              Real Estate
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={4} sx={{ mb: 10 }}>
          {Object.entries(footerLinks).map(([key, links]) => (
            <Grid item xs={12} sm={6} md={2.4} key={key}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>
                {t(`footer.${key}`)}
              </Typography>
              {links.map((link, i) => (
                <Typography key={i} sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', mb: 1.5, cursor: 'pointer', '&:hover': { color: '#E6B91E' } }}>
                  {link}
                </Typography>
              ))}
            </Grid>
          ))}

          <Grid item xs={12} sm={6} md={2.4}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>
              {t('footer.contact')}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', mb: 2 }}>
              {t('footer.address')}
            </Typography>
            <Typography sx={{ color: 'white', fontWeight: 600, fontSize: '14px', mb: 4 }}>
              {t('footer.email')}
            </Typography>
            <Button variant="contained" className="premium-button">
              {t('footer.button')}
            </Button>
          </Grid>
        </Grid>
      </Container>

      <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', py: 3 }}>
        <Container maxWidth="xl" sx={{ px: { md: 8 }, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)' }}>
            {t('footer.copyright')}
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <FacebookIcon sx={{ color: 'white', fontSize: 20, cursor: 'pointer', '&:hover': { color: '#E6B91E' } }} />
            <TwitterIcon sx={{ color: 'white', fontSize: 20, cursor: 'pointer', '&:hover': { color: '#E6B91E' } }} />
            <YouTubeIcon sx={{ color: 'white', fontSize: 20, cursor: 'pointer', '&:hover': { color: '#E6B91E' } }} />
            <InstagramIcon sx={{ color: 'white', fontSize: 20, cursor: 'pointer', '&:hover': { color: '#E6B91E' } }} />
            <LinkedInIcon sx={{ color: 'white', fontSize: 20, cursor: 'pointer', '&:hover': { color: '#E6B91E' } }} />
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Footer;