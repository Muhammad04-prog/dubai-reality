import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import dubaiNight from '../../assets/dubai_night.png';
import dubaiHero from '../../assets/dubai_hero.png';
import dubai2 from '../../assets/dubai_2.png';
import dubai3 from '../../assets/dubai_3.png';

const stats = [
  { number: '20', label: 'YEARS\nWORKING' },
  { number: '7', label: 'TALANTED\nMANAGERS' },
  { number: '100+', label: 'COMPUTLY\nPROJECTS' },
];

const GalleryStats = () => {
  return (
    <Box sx={{ bgcolor: '#1E1E1E', pb: 8 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1.4fr' },
            gridTemplateRows: { sm: '220px 220px' },
            gap: '8px',
          }}
        >
          <Box
            component="img"
            src={dubaiNight}
            alt="Dubai night skyline"
            sx={{ width: '100%', height: { xs: 200, sm: '100%' }, objectFit: 'cover', display: 'block' }}
          />
          <Box
            component="img"
            src={dubaiHero}
            alt="Dubai skyline at sunset"
            sx={{
              width: '100%',
              height: { xs: 200, sm: '100%' },
              objectFit: 'cover',
              display: 'block',
              gridRow: { sm: '1 / 3' },
              gridColumn: { sm: '2' },
            }}
          />
          <Box
            component="img"
            src={dubai2}
            alt="Dubai marina"
            sx={{ width: '100%', height: { xs: 200, sm: '100%' }, objectFit: 'cover', display: 'block' }}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: { xs: 4, sm: 8 },
            pt: 5,
            flexWrap: 'wrap',
          }}
        >
          {stats.map(({ number, label }) => (
            <Box key={number} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography
                sx={{
                  color: '#E6B91E',
                  fontSize: { xs: '2.5rem', sm: '3rem' },
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                {number}
              </Typography>
              <Typography
                sx={{
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  whiteSpace: 'pre-line',
                  lineHeight: 1.5,
                }}
              >
                {label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default GalleryStats;
