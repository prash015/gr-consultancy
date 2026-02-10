import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";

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
  TextField,
  Stack,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
} from "@mui/material";

const initialClients = [
  { id: 1, name: "ABC Pvt Ltd", gst: "27ABCDE1234F1Z5", phone: "9876543210", status: "Active" },
  { id: 2, name: "XYZ Industries", gst: "27XYZDE5678G1Z2", phone: "9123456780", status: "Pending" },
  { id: 3, name: "MNO Traders", gst: "27MNOAB4321K1Z9", phone: "9988776655", status: "Active" },
];

const statusOptions = ["Active", "Pending", "Inactive"];

const getStatusColor = (status) => {
  switch (status) {
    case "Active":
      return "success";
    case "Pending":
      return "warning";
    case "Inactive":
      return "default";
    default:
      return "default";
  }
};

export default function Clients() {
  const { clients, setClients } = useAppContext();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({ name: "", gst: "", phone: "", status: "Active" });

  const filteredClients = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleConfirmDelete = () => {
    setClients(clients.filter((c) => c.id !== deleteId));
    setDeleteId(null);
  };

  const handleSave = () => {
    if (editingId) {
      setClients(
        clients.map((c) => (c.id === editingId ? { id: editingId, ...form } : c))
      );
    } else {
      setClients([...clients, { id: Date.now(), ...form }]);
    }

    setOpen(false);
    setEditingId(null);
    setForm({ name: "", gst: "", phone: "", status: "Active" });
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Clients Management
      </Typography>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="space-between"
            sx={{ mb: 2 }}
          >
            <TextField
              label="Search client..."
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <Button
              variant="contained"
              sx={{ backgroundColor: "#0B5ED7" }}
              onClick={() => {
                setEditingId(null);
                setForm({ name: "", gst: "", phone: "", status: "Active" });
                setOpen(true);
              }}
            >
              + Add Client
            </Button>
          </Stack>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><b>Name</b></TableCell>
                  <TableCell><b>GST</b></TableCell>
                  <TableCell><b>Phone</b></TableCell>
                  <TableCell><b>Status</b></TableCell>
                  <TableCell align="right"><b>Actions</b></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow key={client.id}>
                    <TableCell>{client.name}</TableCell>
                    <TableCell>{client.gst}</TableCell>
                    <TableCell>{client.phone}</TableCell>
                    <TableCell>
                      <Chip label={client.status} color={getStatusColor(client.status)} size="small" />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        sx={{ mr: 1 }}
                        onClick={() => {
                          setForm(client);
                          setEditingId(client.id);
                          setOpen(true);
                        }}
                      >
                        Edit
                      </Button>

                      <Button
                        size="small"
                        color="error"
                        onClick={() => setDeleteId(client.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add/Edit Modal */}
      {open && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1300,
          }}
        >
          <Card sx={{ width: 400, borderRadius: 3, p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              {editingId ? "Edit Client" : "Add New Client"}
            </Typography>

            <TextField
              fullWidth
              label="Client Name"
              margin="normal"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <TextField
              fullWidth
              label="GST Number"
              margin="normal"
              value={form.gst}
              onChange={(e) => setForm({ ...form, gst: e.target.value })}
            />

            <TextField
              fullWidth
              label="Phone"
              margin="normal"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <TextField
              select
              fullWidth
              label="Status"
              margin="normal"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {statusOptions.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>

            <Stack direction="row" spacing={2} sx={{ mt: 2, justifyContent: "flex-end" }}>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="contained" onClick={handleSave}>Save</Button>
            </Stack>
          </Card>
        </Box>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)}>
        <DialogTitle>Delete Client</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this client?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleConfirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
