import React from 'react';
import { Box, Container, Grid } from '@mui/material';
import gallery1 from '../../assets/gallery_1.png';
import gallery2 from '../../assets/gallery_2.png';

const GallerySection = () => {
  return (
    <Box sx={{ py: 5, bgcolor: '#1E1E1E' }}>
      <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Box component="img" src={gallery1} sx={{ width: '100%', height: '400px', objectFit: 'cover' }} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box component="img" src={gallery2} sx={{ width: '100%', height: '400px', objectFit: 'cover' }} />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default GallerySection;