import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import dubai1 from '../../assets/slider1.svg';
import dubai2 from '../../assets/dubai_hero.png';
import dubai3 from '../../assets/dubai_3.png';

const HeroSlider = () => {
  const { t } = useTranslation();

  const slides = [dubai1, dubai2, dubai3];

  return (
    <Box sx={{ height: '90vh', position: 'relative' }}>
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={{
          nextEl: '.swiper-next',
          prevEl: '.swiper-prev',
        }}
        autoplay={{ delay: 5000 }}
        loop={true}
        style={{ height: '100%', width: '100%' }}
      >
        {slides.map((img, index) => (
          <SwiperSlide key={index}>
            <Box
              sx={{
                height: '100%',
                width: '100%',
                backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
                <Box sx={{ position: 'relative', maxWidth: '800px' }}>
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -40,
                      left: -40,
                      width: '150px',
                      height: '100%',
                      borderLeft: '2px solid #E6B91E',
                      borderTop: '2px solid #E6B91E',
                      pointerEvents: 'none',
                      opacity: 0.8
                    }}
                  />

                  <Typography variant="overline" sx={{ color: 'white', letterSpacing: 4, mb: 2, display: 'block', opacity: 0.8 }}>
                    {t('hero.subtitle')}
                  </Typography>
                  
                  <Typography variant="h1" sx={{ 
                    fontWeight: 700, 
                    fontSize: { xs: '3rem', md: '5rem' },
                    color: 'white',
                    lineHeight: 1.1,
                    mb: 4
                  }}>
                    {t('hero.title_part1')} <br />
                    <Box component="span" sx={{ color: '#E6B91E' }}>{t('hero.title_part2')}</Box> {t('hero.title_part3')}
                  </Typography>

                  <Button 
                    variant="text" 
                    sx={{ 
                      color: 'white', 
                      textTransform: 'none', 
                      fontSize: '18px',
                      gap: 2,
                      '&:hover': { color: '#E6B91E' }
                    }}
                  >
                    {t('hero.consultation')} <ArrowForwardIcon />
                  </Button>
                </Box>
              </Container>
            </Box>
          </SwiperSlide>
        ))}

        <Box sx={{ 
          position: 'absolute', 
          bottom: 40, 
          left: { xs: 20, md: 80 }, 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2,
          color: 'white',
          zIndex: 10
        }}>
          <Typography className="swiper-prev" sx={{ cursor: 'pointer', fontWeight: 600 }}>{t('hero.prev')}</Typography>
          <Box sx={{ width: '40px', height: '1px', bgcolor: 'white' }} />
          <Typography className="swiper-next" sx={{ cursor: 'pointer', fontWeight: 600 }}>{t('hero.next')}</Typography>
        </Box>
      </Swiper>
    </Box>
  );
};

export default HeroSlider;
