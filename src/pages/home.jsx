import React from "react";
import { Box } from "@mui/material";
import HeroSlider from "../components/Home/HeroSlider";
import StatsSection from "../components/Home/StatsSection";
import SocialIcons from "../components/Home/SocialIcons";
import PropertySlider from "../components/Home/PropertySlider";
import ExpertiseSection from "../components/Home/ExpertiseSection";
import QuoteSection from "../components/Home/QuoteSection";
import GallerySection from "../components/Home/GallerySection";
import AboutTextSection from "../components/Home/AboutTextSection";
import ContactSection from "../components/Home/ContactSection";
import ArticlesSection from "../components/Home/ArticlesSection";
import TestimonialsSection from "../components/Home/TestimonialsSection";
import FAQSection from "../components/Home/FAQSection";

const Home = () => {
  return (
    <Box sx={{minHeight: '100vh', position: 'relative', bgcolor: '#1E1E1E', overflow: 'hidden', }}>
      <SocialIcons />
      <HeroSlider />
      <StatsSection />
      <PropertySlider />
      <ExpertiseSection />
      <QuoteSection />
      <GallerySection />
      <AboutTextSection />
      <ContactSection />
      <ArticlesSection />
      <TestimonialsSection />
      <FAQSection />
    </Box>
  );
};

export default Home;
