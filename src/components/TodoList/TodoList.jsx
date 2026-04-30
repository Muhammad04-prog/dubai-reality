import { Box, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import TodoItem from "../TodoItem/TodoItem";
import AddModal from "../AddModal/AddModal";
import EditModal from "../EditModal/EditModal";
import InfoModal from "../InfoModal/InfoModal";
import { Button, Typography, Container } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const STORAGE_KEY = "local_todos";

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function TodoList() {
  const [todos, setTodos] = useState(loadTodos);
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null);

  const [editOpen, setEditOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const filteredTodos = todos.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = async () => {
    if (!name.trim()) return;
    let images = [];
    if (file) {
      const base64 = await fileToBase64(file);
      images = [{ imageName: base64, isBase64: true }];
    }
    const newTodo = {
      id: generateId(),
      name: name.trim(),
      description: desc.trim(),
      isCompleted: false,
      images,
    };
    setTodos((prev) => [newTodo, ...prev]);
    setOpen(false);
    setName("");
    setDesc("");
    setFile(null);
  };

  const handleEdit = async (id, newName, newDesc, newFile, newIsCompleted) => {
    let extraImages = [];
    if (newFile) {
      const base64 = await fileToBase64(newFile);
      extraImages = [{ imageName: base64, isBase64: true }];
    }
    setTodos((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        return {
          ...t,
          name: newName,
          description: newDesc,
          isCompleted: newIsCompleted,
          images: newFile ? [...(t.images || []), ...extraImages] : t.images,
        };
      })
    );
    setEditOpen(false);
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const openEdit = (item) => {
    setSelectedItem(item);
    setEditOpen(true);
  };

  const openInfo = (item) => {
    setSelectedItem(item);
    setInfoOpen(true);
  };

  return (
    <Container sx={{ py: 4, mb: 10 }}>
      <Typography variant="h4" sx={{ mb: 4, color: "white", textAlign: "center" }}>
        Todo List
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 4, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
        <TextField
          variant="outlined"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            backgroundColor: "#1A1A1A",
            borderRadius: 1,
            minWidth: "250px",
            input: { color: "white" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#333" },
              "&:hover fieldset": { borderColor: "#CAFF33" },
              "&.Mui-focused fieldset": { borderColor: "#CAFF33" },
            },
          }}
        />
        <Button
          variant="contained"
          sx={{ color: "black", backgroundColor: "#CAFF33", "&:hover": { backgroundColor: "#b3e629" }, fontWeight: "bold" }}
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
        >
          Add Todo
        </Button>
      </Box>

      <style>
        {`
          .swiper-button-next, .swiper-button-prev { color: #CAFF33 !important; }
          .swiper-pagination-bullet { background: white !important; }
          .swiper-pagination-bullet-active { background: #CAFF33 !important; }
        `}
      </style>

      <Box sx={{ position: "relative", width: "100%" }}>
        {filteredTodos.length > 0 ? (
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            navigation
            pagination={{ clickable: true }}
            style={{ paddingBottom: "60px", padding: "10px" }}
          >
            {filteredTodos.map((todo) => (
              <SwiperSlide key={todo.id} style={{ display: "flex", justifyContent: "center" }}>
                <TodoItem
                  item={todo}
                  onDelete={() => handleDelete(todo.id)}
                  onEdit={() => openEdit(todo)}
                  onInfo={() => openInfo(todo)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <Typography
            sx={{ color: "gray", width: "100%", textAlign: "center", py: 5, backgroundColor: "#1A1A1A", borderRadius: "16px" }}
          >
            No todos found. Try a different search term or add a new task.
          </Typography>
        )}
      </Box>

      <AddModal open={open} setOpen={setOpen} addUser={handleAdd} name={name} setName={setName} desc={desc} setDesc={setDesc} file={file} setFile={setFile} />
      <EditModal open={editOpen} setOpen={setEditOpen} editUser={handleEdit} item={selectedItem} />
      <InfoModal open={infoOpen} setOpen={setInfoOpen} item={selectedItem} />
    </Container>
  );
}
