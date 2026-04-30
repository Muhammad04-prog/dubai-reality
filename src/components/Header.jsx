import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box, Menu, MenuItem } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useTranslation } from 'react-i18next';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState(null);
  
  const handleOpenMenu = (event) => setAnchorEl(event.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  const changeLanguage = (lng) => i18n.changeLanguage(lng);
  const currentLang = i18n.language || 'en';

  return (
    <AppBar position="absolute" sx={{ background: 'transparent', boxShadow: 'none', pt: 2 }}>
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 8 } }}>
        <Box component={Link} to="/" sx={{ display: 'flex', flexDirection: 'column', color: 'white' }}>
          <Box sx={{ border: '2px solid #E6B91E', p: '2px 8px' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: 1, mb: -0.5 }}>
              DubaiRealty
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '10px', color: '#E6B91E' }}>
              Real Estate
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, alignItems: 'center' }}>
          <Button
            onClick={handleOpenMenu}
            endIcon={<KeyboardArrowDownIcon sx={{ color: '#E6B91E' }} />}
            sx={{ color: 'white', textTransform: 'none', fontWeight: 500 }}
          >
            {t('header.buy')}
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleCloseMenu}
            PaperProps={{
              sx: {
                bgcolor: '#1E1E1E',
                color: 'white',
                borderRadius: 0,
                mt: 1,
                '& .MuiMenuItem-root:hover': {
                  bgcolor: '#E6B91E',
                  color: 'black',
                },
              }
            }}
          >
            <MenuItem onClick={handleCloseMenu}>{t('header.categories.one')}</MenuItem>
            <MenuItem onClick={handleCloseMenu} sx={{ bgcolor: '#E6B91E', color: 'black' }}>
              {t('header.categories.dubai')}
            </MenuItem>
            <MenuItem onClick={handleCloseMenu}>{t('header.categories.twentyfive')}</MenuItem>
          </Menu>

          <Button component={Link} to="/blog" sx={{ color: 'white', textTransform: 'none', fontWeight: 500 }}>
            {t('header.blog')}
          </Button>
          <Button component={Link} to="/about" sx={{ color: 'white', textTransform: 'none', fontWeight: 500 }}>
            {t('header.about')}
          </Button>
          <Button component={Link} to="/contact" sx={{ color: 'white', textTransform: 'none', fontWeight: 500 }}>
            {t('header.contact')}
          </Button>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Button variant="contained" className="premium-button" sx={{ display: { xs: 'none', sm: 'block' } }}>
            {t('header.consultation')}
          </Button>
          <Box sx={{ display: 'flex', gap: 1, fontSize: '14px' }}>
            <Typography 
              onClick={() => changeLanguage('en')}
              sx={{ 
                color: currentLang.startsWith('en') ? '#E6B91E' : 'rgba(255,255,255,0.5)', 
                cursor: 'pointer', 
                fontWeight: currentLang.startsWith('en') ? 600 : 400 
              }}
            >
              EN
            </Typography>
            <Typography 
              onClick={() => changeLanguage('ru')}
              sx={{ 
                color: currentLang.startsWith('ru') ? '#E6B91E' : 'rgba(255,255,255,0.5)', 
                cursor: 'pointer', 
                fontWeight: currentLang.startsWith('ru') ? 600 : 400 
              }}
            >
              RU
            </Typography>
          </Box>
          <Typography sx={{ display: { xs: 'none', lg: 'block' }, fontWeight: 600 }}>
            +7 (212) 674-25-10
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;