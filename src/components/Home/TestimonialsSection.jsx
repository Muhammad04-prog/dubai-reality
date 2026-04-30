import React from "react";
import { Box, Typography, Container, Avatar } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import avatar1 from "../../assets/avatar_1.png";
import avatar2 from "../../assets/avatar_2.png";

const TestimonialsSection = () => {
  const { t } = useTranslation();

  const testimonials = [
    { key: "p1", img: avatar1 },
    { key: "p2", img: avatar2 },
    { key: "p1", img: avatar1 },
  ];

  return (
    <Box sx={{ py: 15, bgcolor: "#1E1E1E" }}>
      <Container maxWidth="xl" sx={{ px: { md: 8 } }}>
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          speed={800}
          pagination={{ clickable: true }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          breakpoints={{
            900: { slidesPerView: 2 },
          }}
          style={{ paddingBottom: "60px" }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <Box sx={{ position: "relative", pt: 6 }}>
                <Avatar
                  src={item.img}
                  sx={{
                    width: 100,
                    height: 100,
                    position: "absolute",
                    top: 0,
                    left: 40,
                    zIndex: 2,
                    border: "4px solid #1E1E1E",
                  }}
                />
                <Box
                  sx={{
                    border: "1px solid rgba(230, 185, 30, 0.3)",
                    p: 5,
                    bgcolor: "rgba(255,255,255,0.02)",
                    minHeight: "250px",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      mb: 3,
                    }}
                  >
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{ color: "white", fontWeight: 700 }}
                      >
                        {t(`testimonials.${item.key}.name`)}
                      </Typography>
                      <Typography sx={{ color: "#E6B91E", fontSize: "14px" }}>
                        {t(`testimonials.${item.key}.role`)}
                      </Typography>
                    </Box>
                    <FormatQuoteIcon
                      sx={{ color: "#E6B91E", fontSize: 40, opacity: 0.5 }}
                    />
                  </Box>
                  <Typography
                    sx={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}
                  >
                    {t(`testimonials.${item.key}.text`)}
                  </Typography>
                </Box>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>

      <style>
        {`
          .swiper-pagination-bullet {
            background: rgba(255,255,255,0.3) !important;
            opacity: 1 !important;
          }
          .swiper-pagination-bullet-active {
            background: #E6B91E !important;
          }
        `}
      </style>
    </Box>
  );
};

export default TestimonialsSection;
