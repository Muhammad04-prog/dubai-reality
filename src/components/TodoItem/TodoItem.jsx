import { Button, Card, CardContent, Typography, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

export default function TodoItem({ item, onDelete, onEdit, onInfo }) {
  return (
    <Card sx={{width: "100%", maxWidth: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 1, backgroundColor: "#1A1A1A", color: "white", borderRadius: "16px", border: "1px solid #333", boxShadow: "0 8px 16px rgba(0,0,0,0.5)", transition: "transform 0.3s, box-shadow 0.3s", "&:hover": {transform: "translateY(-5px)",boxShadow: "0 12px 24px rgba(202, 255, 51, 0.15)",border: "1px solid #CAFF33"}}}>
      <Box sx={{width: "100%", height: 160, position: "relative", overflow: "hidden", borderTopLeftRadius: "16px", borderTopRightRadius: "16px" }}>
        {item.images && item.images.length > 0 ? (
          <Swiper modules={[Pagination]}pagination={{ clickable: true }}spaceBetween={0}slidesPerView={1}style={{ width: "100%", height: "100%" }}nested={true}>
            {item.images.map((img, idx) => (
              <SwiperSlide key={idx}>
                <img src={img.isBase64 ? img.imageName : img.imageName} alt={`${item.name} ${idx}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <Box sx={{width: "100%", height: "100%", backgroundColor: "#333", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Typography variant="body2" color="#777">No Image</Typography>
          </Box>
        )}
      </Box>
      <CardContent sx={{width: "100%", pb: "16px !important", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Typography variant="h6" sx={{ fontSize: 18, fontWeight: "bold", textAlign: "center", mb: 0.5, color: "#fff" }}>
          {item.name}
        </Typography>
        <Typography variant="body2" sx={{ fontSize: 13, color: "#A0A0A0", textAlign: "center", mb: 2, height: "40px", overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
          {item.description}
        </Typography>
        <Box sx={{ px: 2, py: 0.5, borderRadius: "20px", mb: 2,backgroundColor: item.isCompleted ? "rgba(202, 255, 51, 0.1)" : "rgba(255, 100, 100, 0.1)",border: `1px solid ${item.isCompleted ? "#CAFF33" : "#ff6b6b"}` }}>
          <Typography variant="caption" sx={{ color: item.isCompleted ? "#CAFF33" : "#ff6b6b", fontWeight: "bold" }}>
            {item.isCompleted ? "Completed" : "Not Completed"}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 1, width: "100%", justifyContent: "center" }}>
          <Button onClick={onInfo} sx={{ color: "black", backgroundColor: "#CAFF33", minWidth: "auto", px: 2, borderRadius: "20px", "&:hover": { backgroundColor: "#b3e629" } }} size="small">
            Info
          </Button>
          <Button onClick={onEdit} sx={{ color: "white", borderColor: "#555", borderRadius: "20px", "&:hover": { borderColor: "#fff" } }} variant="outlined" size="small">
            Edit
          </Button>
          <Button onClick={onDelete} sx={{ color: "#ff6b6b", borderColor: "#ff6b6b", borderRadius: "20px", "&:hover": { backgroundColor: "rgba(255, 100, 100, 0.1)" } }} variant="outlined" size="small">
            Delete
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}