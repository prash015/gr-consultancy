import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

// NOTE: initial documents don't have real file URLs yet
const initialDocs = [
  { id: 1, name: "Approval Letter.pdf", type: "PDF", url: null },
  { id: 2, name: "Invoice_ABC.jpg", type: "Image", url: null },
];

export default function Documents() {
  const [documents, setDocuments] = useState(initialDocs);
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleUpload = () => {
    if (!file) return;

    const fileUrl = URL.createObjectURL(file); // temporary browser URL

    const newDoc = {
      id: Date.now(),
      name: file.name,
      type: file.type.includes("pdf") ? "PDF" : "Image",
      url: fileUrl,
    };

    setDocuments([...documents, newDoc]);
    setFile(null);
    setOpen(false);
  };

  const handleDelete = () => {
    setDocuments(documents.filter((d) => d.id !== deleteId));
    setDeleteId(null);
  };

  const handleDownload = (doc) => {
    if (!doc.url) {
      alert("This is a sample document. Upload a real file to download.");
      return;
    }

    const link = document.createElement("a");
    link.href = doc.url;
    link.download = doc.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpen = (doc) => {
    if (!doc.url) {
      alert("This is a sample document. Upload a real file to open.");
      return;
    }

    window.open(doc.url, "_blank");
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Document Management
      </Typography>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Stack direction="row" justifyContent="flex-end" sx={{ mb: 2 }}>
            <Button variant="contained" onClick={() => setOpen(true)}>
              Upload Document
            </Button>
          </Stack>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><b>File Name</b></TableCell>
                  <TableCell><b>Type</b></TableCell>
                  <TableCell align="right"><b>Actions</b></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell>{doc.name}</TableCell>
                    <TableCell>{doc.type}</TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button
                          size="small"
                          variant="outlined"
                          disabled={!doc.url}
                          onClick={() => handleOpen(doc)}
                        >
                          Open
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          disabled={!doc.url}
                          onClick={() => handleDownload(doc)}
                        >
                          Download
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          variant="contained"
                          onClick={() => setDeleteId(doc.id)}
                        >
                          Delete
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Upload Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Upload Document</DialogTitle>
        <DialogContent>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpload}>
            Upload
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)}>
        <DialogTitle>Delete Document</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this document?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}