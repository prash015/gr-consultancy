import React from "react";
import { Box, Card, CardContent, TextField, Button, Typography } from "@mui/material";

export default function Login() {
  const handleLogin = () => {
    // temporary fake login (later connect backend)
    localStorage.setItem("token", "demo-token");
    window.location.href = "/dashboard";
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F8F9FA",
      }}
    >
      <Card sx={{ width: 350, borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold", textAlign: "center" }}>
            GR Consultancy Login
          </Typography>

          <TextField fullWidth label="Email" margin="normal" />
          <TextField fullWidth label="Password" type="password" margin="normal" />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2, backgroundColor: "#0B5ED7" }}
            onClick={handleLogin}
          >
            Login
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
