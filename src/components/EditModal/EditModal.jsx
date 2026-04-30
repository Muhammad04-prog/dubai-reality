import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Checkbox, FormControlLabel } from "@mui/material";
import Uploader from "../shared/Uploader";
import { useState, useEffect } from "react";

export default function EditModal({ open, setOpen, editUser, item }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (item) {
      setName(item.name || "");
      setDesc(item.description || "");
      setIsCompleted(item.isCompleted || false);
      setFile(null); // Reset file
    }
  }, [item, open]);

  const handleSave = () => {
    editUser(item.id, name, desc, file, isCompleted);
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)}PaperProps={{sx: {backgroundColor: "#1A1A1A", color: "white", borderRadius: "16px", border: "1px solid #333", minWidth: "400px"}}}>
      <DialogTitle sx={{ fontWeight: "bold", borderBottom: "1px solid #333", pb: 2 }}>{"Edit Todo"}</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 3, pt: "24px !important" }}>
        <Uploader onChange={(e) => setFile(e.target.files[0])} />
        <TextField value={name}
          onChange={(e) => setName(e.target.value)}
          label="Name"
          fullWidth
          variant="outlined"
          sx={{
            input: { color: 'white' },
            label: { color: 'gray' },
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#333' },
              '&:hover fieldset': { borderColor: '#CAFF33' },
              '&.Mui-focused fieldset': { borderColor: '#CAFF33' },
            },
          }}
        />
        <TextField value={desc}onChange={(e) => setDesc(e.target.value)}label="Description"fullWidthmultiline rows={3}variant="outlined"
          sx={{
            textarea: { color: 'white' },label: { color: 'gray' },'& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#333' },'&:hover fieldset': { borderColor: '#CAFF33' },
              '&.Mui-focused fieldset': { borderColor: '#CAFF33' },
            },
          }}
        />
        <FormControlLabel control={<Checkbox checked={isCompleted} onChange={(e) => setIsCompleted(e.target.checked)}sx={{ color: "gray", "&.Mui-checked": { color: "#CAFF33" } }} />}label="Completed"sx={{ color: "white" }}/>
      </DialogContent>
      <DialogActions sx={{ p: 3, borderTop: "1px solid #333" }}>
        <Button onClick={() => setOpen(false)} sx={{ color: "#fff" }}>Cancel</Button>
        <Button onClick={handleSave} sx={{ color: "black", backgroundColor: "#CAFF33", px: 3, borderRadius: "20px", fontWeight: "bold", "&:hover": { backgroundColor: "#b3e629" } }}>
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
