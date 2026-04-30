import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography, Box, IconButton } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

export default function InfoModal({ open, setOpen, item }) {
  if (!item) return null;

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: "#1A1A1A",
          color: "white",
          borderRadius: "16px",
          border: "1px solid #333",
        }
      }}
    >
      <DialogTitle sx={{ fontWeight: "bold", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        Todo Details
        <IconButton onClick={() => setOpen(false)} sx={{ color: "white" }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ borderColor: "#333" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "center" }}>
          
          {item.images && item.images.length > 0 && (
            <Box sx={{ width: "100%", maxWidth: "100%", borderRadius: "12px", overflow: "hidden", position: "relative" }}>
              <style>
                {`
                  .info-swiper .swiper-button-next, .info-swiper .swiper-button-prev {
                    color: #CAFF33 !important;
                    transform: scale(0.7);
                  }
                  .info-swiper .swiper-pagination-bullet {
                    background: white !important;
                  }
                  .info-swiper .swiper-pagination-bullet-active {
                    background: #CAFF33 !important;
                  }
                `}
              </style>
              <Swiper
                className="info-swiper"
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                spaceBetween={10}
                slidesPerView={1}
                style={{ width: "100%", height: "300px" }}
              >
                {item.images.map((img, idx) => (
                  <SwiperSlide key={idx} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img
                      src={img.imageName}
                      alt={`Todo ${idx}`}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Box>
          )}

          <Box sx={{ width: "100%", backgroundColor: "#111", p: 3, borderRadius: "12px", border: "1px solid #333" }}>
            <Typography variant="overline" sx={{ color: "#CAFF33", fontWeight: "bold", fontSize: "12px" }}>
              TITLE
            </Typography>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
              {item.name}
            </Typography>
            
            <Typography variant="overline" sx={{ color: "#CAFF33", fontWeight: "bold", fontSize: "12px" }}>
              DESCRIPTION
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: "#ccc" }}>
              {item.description}
            </Typography>
            
            <Typography variant="overline" sx={{ color: "#CAFF33", fontWeight: "bold", fontSize: "12px" }}>
              STATUS
            </Typography>
            <Box sx={{ display: "inline-block", mt: 0.5 }}>
              <Typography variant="body2" sx={{ 
                backgroundColor: item.isCompleted ? "rgba(202, 255, 51, 0.1)" : "rgba(255, 100, 100, 0.1)",
                color: item.isCompleted ? "#CAFF33" : "#ff6b6b",
                px: 2, py: 0.5, borderRadius: "20px", fontWeight: "bold", border: `1px solid ${item.isCompleted ? "#CAFF33" : "#ff6b6b"}`
              }}>
                {item.isCompleted ? "Completed" : "In Progress"}
              </Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button 
          onClick={() => setOpen(false)}
          sx={{ color: "black", backgroundColor: "#CAFF33", borderRadius: "30px", px: 4, fontWeight: "bold", "&:hover": { backgroundColor: "#b3e629" } }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
