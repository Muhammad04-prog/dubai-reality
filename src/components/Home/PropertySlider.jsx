import React from 'react';
import { Box, Typography, Container, Card, CardMedia, CardContent } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import img1 from '../../assets/dubai_hero.png';
import img2 from '../../assets/dubai_2.png';
import img3 from '../../assets/dubai_3.png';

const PropertySlider = () => {
  const { t } = useTranslation();

  const properties = [
    { key: 'p1', img: img1 },
    { key: 'p2', img: img2 },
    { key: 'p3', img: img3 },
    { key: 'p4', img: img1 },
  ];

  return (
    <Box sx={{ py: 10, bgcolor: '#1E1E1E' }}>
      <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
        <Typography variant="h3" sx={{ color: 'white', fontWeight: 700, mb: 6 }}>
          {t('properties.featured')} <Box component="span" sx={{ color: '#E6B91E' }}>{t('properties.properties')}</Box>
        </Typography>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          loop={true}
          autoplay={{ delay: 3000 }}
          breakpoints={{  
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          style={{ paddingBottom: '50px' }}
        >
          {properties.map((item, index) => (
            <SwiperSlide key={index}>
              <Card sx={{ bgcolor: '#252525', borderRadius: 0, border: '1px solid rgba(255,255,255,0.05)' }}>
                <CardMedia
                  component="img"
                  height="250"
                  image={item.img}
                  alt={t(`properties.${item.key}.title`)}
                />
                <CardContent>
                  <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
                    {t(`properties.${item.key}.title`)}
                  </Typography>
                  <Typography sx={{ color: '#E6B91E', fontWeight: 700, mt: 1 }}>
                    {t(`properties.${item.key}.price`)}
                  </Typography>
                </CardContent>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
};

export default PropertySlider;
