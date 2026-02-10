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
  Stack,
  TextField,
  MenuItem,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

const statusOptions = ["Draft", "Submitted", "Pending", "Approved", "Rejected"];

const getStatusColor = (status) => {
  switch (status) {
    case "Approved":
      return "success";
    case "Pending":
      return "warning";
    case "Rejected":
      return "error";
    case "Submitted":
      return "primary";
    default:
      return "default";
  }
};

export default function Subsidy() {
  const { subsidies, setSubsidies } = useAppContext();

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({
    client: "",
    scheme: "",
    amount: "",
    status: "Draft",
  });

  // -------- SAVE --------
  const handleSave = () => {
    const payload = {
      id: editingId ?? Date.now(),
      client: form.client,
      scheme: form.scheme,
      amount: Number(form.amount || 0),
      status: form.status,
    };

    if (editingId) {
      setSubsidies(subsidies.map((s) => (s.id === editingId ? payload : s)));
    } else {
      setSubsidies([...subsidies, payload]);
    }

    setOpen(false);
    setEditingId(null);
    setForm({ client: "", scheme: "", amount: "", status: "Draft" });
  };

  // -------- DELETE --------
  const handleConfirmDelete = () => {
    setSubsidies(subsidies.filter((s) => s.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Subsidy Management
      </Typography>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Stack direction="row" justifyContent="flex-end" sx={{ mb: 2 }}>
            <Button
              variant="contained"
              onClick={() => {
                setEditingId(null);
                setForm({ client: "", scheme: "", amount: "", status: "Draft" });
                setOpen(true);
              }}
            >
              + Apply Subsidy
            </Button>
          </Stack>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><b>Client</b></TableCell>
                  <TableCell><b>Scheme</b></TableCell>
                  <TableCell><b>Amount</b></TableCell>
                  <TableCell><b>Status</b></TableCell>
                  <TableCell align="right"><b>Actions</b></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {subsidies.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>{s.client}</TableCell>
                    <TableCell>{s.scheme}</TableCell>
                    <TableCell>₹{s.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <Chip label={s.status} color={getStatusColor(s.status)} size="small" />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        onClick={() => {
                          setEditingId(s.id);
                          setForm({
                            client: s.client,
                            scheme: s.scheme,
                            amount: s.amount,
                            status: s.status,
                          });
                          setOpen(true);
                        }}
                      >
                        Edit
                      </Button>

                      <Button size="small" color="error" onClick={() => setDeleteId(s.id)}>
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

      {/* Modal */}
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
              {editingId ? "Edit Subsidy" : "Apply New Subsidy"}
            </Typography>

            <TextField fullWidth label="Client Name" margin="normal"
              value={form.client}
              onChange={(e) => setForm({ ...form, client: e.target.value })}
            />

            <TextField fullWidth label="Scheme Name" margin="normal"
              value={form.scheme}
              onChange={(e) => setForm({ ...form, scheme: e.target.value })}
            />

            <TextField fullWidth label="Amount" type="number" margin="normal"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />

            <TextField select fullWidth label="Status" margin="normal"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {statusOptions.map((status) => (
                <MenuItem key={status} value={status}>{status}</MenuItem>
              ))}
            </TextField>

            <Stack direction="row" spacing={2} sx={{ mt: 2, justifyContent: "flex-end" }}>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="contained" onClick={handleSave}>Save</Button>
            </Stack>
          </Card>
        </Box>
      )}

      {/* Delete Dialog */}
      <Dialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)}>
        <DialogTitle>Delete Subsidy</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this subsidy record?</Typography>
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
