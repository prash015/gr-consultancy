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
  TextField,
  Stack,
} from "@mui/material";

const initialClients = [
  { id: 1, name: "ABC Pvt Ltd", gst: "27ABCDE1234F1Z5", phone: "9876543210", status: "Active" },
  { id: 2, name: "XYZ Industries", gst: "27XYZDE5678G1Z2", phone: "9123456780", status: "Pending" },
  { id: 3, name: "MNO Traders", gst: "27MNOAB4321K1Z9", phone: "9988776655", status: "Active" },
];

export default function Clients() {
  const [clients, setClients] = useState(initialClients);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", gst: "", phone: "", status: "Active" });

  const filteredClients = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setClients(clients.filter((c) => c.id !== id));
  };

  const handleAddClient = () => {
    const newClient = {
      id: Date.now(),
      ...form,
    };

    setClients([...clients, newClient]);
    setOpen(false);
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
              variant="outlined"
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <Button variant="contained" sx={{ backgroundColor: "#0B5ED7" }} onClick={() => setOpen(true)}>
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
                    <TableCell>{client.status}</TableCell>
                    <TableCell align="right">
                      <Button size="small" sx={{ mr: 1 }}>
                        Edit
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        onClick={() => handleDelete(client.id)}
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

      {/* Add Client Modal */}
      {open && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1300,
          }}
        >
          <Card sx={{ width: 400, borderRadius: 3, p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Add New Client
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

            <Stack direction="row" spacing={2} sx={{ mt: 2, justifyContent: "flex-end" }}>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="contained" sx={{ backgroundColor: "#0B5ED7" }} onClick={handleAddClient}>
                Save
              </Button>
            </Stack>
          </Card>
        </Box>
      )}
    </Box>
  );
}
