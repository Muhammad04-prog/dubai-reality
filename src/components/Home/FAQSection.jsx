import React from 'react';
import { Box, Typography, Container, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useTranslation } from 'react-i18next';

const FAQSection = () => {
  const { t } = useTranslation();

  const faqs = ['q1', 'q2', 'q3', 'q4', 'q5'];

  return (
    <Box sx={{ py: 10, bgcolor: '#1E1E1E' }}>
      <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
        <Typography variant="h2" sx={{ color: 'white', fontWeight: 700, mb: 6 }}>
          {t('faq.title')}
        </Typography>

        {faqs.map((key, index) => (
          <Accordion 
            key={index} 
            sx={{ 
              bgcolor: 'transparent', 
              color: 'white', 
              boxShadow: 'none',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '0 !important',
              '&:before': { display: 'none' },
              '&.Mui-expanded': { margin: 0 }
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#E6B91E' }} />}
              sx={{ px: 0, py: 2 }}
            >
              <Typography sx={{ fontSize: '18px', fontWeight: 500 }}>
                {t(`faq.${key}`)}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, pb: 4 }}>
              <Typography sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
                Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, sit amet pellentesque neque est id tortor.
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
};

export default FAQSection;
