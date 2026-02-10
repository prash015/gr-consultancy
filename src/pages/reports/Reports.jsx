import React, { useMemo } from "react";
import { Box, Typography, Card, CardContent } from "@mui/material";
import { useAppContext } from "../../context/AppContext.jsx";

// Recharts
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

export default function Reports() {
  const { clients, subsidies } = useAppContext();

  // ---------- Summary Calculations ----------
  const analytics = useMemo(() => {
    const totalSubsidy = subsidies.reduce((sum, s) => sum + (s.amount || 0), 0);
    const approvedAmount = subsidies
      .filter((s) => s.status === "Approved")
      .reduce((sum, s) => sum + (s.amount || 0), 0);
    const pendingApplications = subsidies.filter((s) => s.status === "Pending").length;
    const totalClients = clients.length;

    return { totalSubsidy, approvedAmount, pendingApplications, totalClients };
  }, [clients, subsidies]);

  // ---------- Chart Data ----------
  const statusData = useMemo(() => {
    const map = {};
    subsidies.forEach((s) => { map[s.status] = (map[s.status] || 0) + 1; });
    return Object.keys(map).map((key) => ({ name: key, value: map[key] }));
  }, [subsidies]);

  const amountData = useMemo(() => {
    const map = {};
    subsidies.forEach((s) => { map[s.status] = (map[s.status] || 0) + (s.amount || 0); });
    return Object.keys(map).map((key) => ({ name: key, amount: map[key] }));
  }, [subsidies]);

  const COLORS = ["#198754", "#ffc107", "#dc3545", "#0d6efd", "#6c757d"];

  return (
    <Box sx={{ width: "100%", p: 2 }}>
      
      {/* Title */}
      <Typography variant="h4" sx={{ mb: 4, fontWeight: "bold" }}>
        Reports & Analytics
      </Typography>

      {/* ---------- Summary Cards (Top Row) ---------- */}
      <Box sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr 1fr" },
        gap: 3,
        mb: 5
      }}>
        {/* Card 1 */}
        <Card sx={{ width: "100%", borderRadius: 2, boxShadow: 2 }}>
          <CardContent>
            <Typography color="text.secondary">Total Subsidy</Typography>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              ₹{analytics.totalSubsidy.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        {/* Card 2 */}
        <Card sx={{ width: "100%", borderRadius: 2, boxShadow: 2 }}>
          <CardContent>
            <Typography color="text.secondary">Approved Amount</Typography>
            <Typography variant="h5" sx={{ color: "green", fontWeight: "bold" }}>
              ₹{analytics.approvedAmount.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        {/* Card 3 */}
        <Card sx={{ width: "100%", borderRadius: 2, boxShadow: 2 }}>
          <CardContent>
            <Typography color="text.secondary">Pending Applications</Typography>
            <Typography variant="h5" sx={{ color: "orange", fontWeight: "bold" }}>
              {analytics.pendingApplications}
            </Typography>
          </CardContent>
        </Card>

        {/* Card 4 */}
        <Card sx={{ width: "100%", borderRadius: 2, boxShadow: 2 }}>
          <CardContent>
            <Typography color="text.secondary">Total Clients</Typography>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              {analytics.totalClients}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* ---------- Charts (The Fix) ---------- */}
      <Box sx={{
        display: "grid",
        // 🔥 Force 2 equal columns on Desktop
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, 
        gap: 4,
        width: "100%"
      }}>
  
        {/* LEFT: Pie Chart */}
        <Card sx={{ borderRadius: 3, p: 2, height: "100%", minHeight: 450, boxShadow: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
              Subsidy Status Distribution
            </Typography>

            <Box sx={{ width: "100%", height: 350 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius="80%" // Uses % so it scales automatically
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {statusData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>

        {/* RIGHT: Bar Chart */}
        <Card sx={{ borderRadius: 3, p: 2, height: "100%", minHeight: 450, boxShadow: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
              Subsidy Amount by Status
            </Typography>

            <Box sx={{ width: "100%", height: 350 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={amountData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                  <Legend verticalAlign="bottom" height={36} />
                  <Bar dataKey="amount" fill="#0B5ED7" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>

      </Box>
    </Box>
  );
}