import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, } from "@mui/material";
import Uploader from "../shared/Uploader";

export default function AddModal({open, setOpen, addUser, name, setName, desc, setDesc, file, setFile}) {
  return (
    <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description" role="alertdialog"
      PaperProps={{ sx: { backgroundColor: "#1A1A1A", color: "white", borderRadius: "16px", border: "1px solid #333", minWidth: "400px" } }}
    >
      <DialogTitle id="alert-dialog-title" sx={{ fontWeight: "bold", borderBottom: "1px solid #333", pb: 2 }}>
        {"Add new todo"}
      </DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 3, pt: "24px !important" }}>
        <Uploader onChange={(e) => setFile(e.target.files[0])} />
        <TextField value={name} onChange={(e) => setName(e.target.value)} label="Name" variant="outlined" fullWidth
          sx={{ input: { color: 'white' }, label: { color: 'gray' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#333' }, '&:hover fieldset': { borderColor: '#CAFF33' }, '&.Mui-focused fieldset': { borderColor: '#CAFF33' } } }}
        />
        <TextField
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          label="Description"
          variant="outlined"
          multiline
          rows={3}
          fullWidth
          sx={{
            textarea: { color: 'white' },
            label: { color: 'gray' },
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#333' },
              '&:hover fieldset': { borderColor: '#CAFF33' },
              '&.Mui-focused fieldset': { borderColor: '#CAFF33' },
            },
          }}
        />
      </DialogContent>
      <DialogActions sx={{ p: 3, borderTop: "1px solid #333" }}>
        <Button onClick={() => setOpen(false)} sx={{ color: "#fff" }}>
          Cancel
        </Button>
        <Button onClick={addUser} sx={{ color: "black", backgroundColor: "#CAFF33", px: 3, borderRadius: "20px", fontWeight: "bold", "&:hover": { backgroundColor: "#b3e629" } }}>
          Add Todo
        </Button>
      </DialogActions>
    </Dialog>
  );
}
