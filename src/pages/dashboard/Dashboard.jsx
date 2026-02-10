import React, { useMemo } from "react";
import { Box, Typography, Card, CardContent } from "@mui/material";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { useAppContext } from "../../context/AppContext";

// Register ChartJS
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: "top" } },
};

export default function Dashboard() {
  const { clients, subsidies } = useAppContext();

  // -------- REAL CALCULATIONS --------
  const analytics = useMemo(() => {
    const totalSubsidy = subsidies.reduce((sum, s) => sum + (s.amount || 0), 0);

    const approvedAmount = subsidies
      .filter((s) => s.status === "Approved")
      .reduce((sum, s) => sum + (s.amount || 0), 0);

    const pendingApplications = subsidies.filter(
      (s) => s.status === "Pending"
    ).length;

    const totalClients = clients.length;

    return {
      totalSubsidy,
      approvedAmount,
      pendingApplications,
      totalClients,
    };
  }, [clients, subsidies]);

  // -------- STAT CARDS --------
  const stats = [
    { title: "Total Subsidy", value: `₹${analytics.totalSubsidy.toLocaleString()}` },
    { title: "Approved Amount", value: `₹${analytics.approvedAmount.toLocaleString()}` },
    { title: "Pending Applications", value: analytics.pendingApplications },
    { title: "Total Clients", value: analytics.totalClients },
  ];

  // -------- PIE CHART (STATUS COUNT) --------
  const pieData = useMemo(() => {
    const map = {};

    subsidies.forEach((s) => {
      map[s.status] = (map[s.status] || 0) + 1;
    });

    return {
      labels: Object.keys(map),
      datasets: [
        {
          data: Object.values(map),
          backgroundColor: ["#4caf50", "#ff9800", "#f44336", "#2196f3", "#9c27b0"],
        },
      ],
    };
  }, [subsidies]);

  // -------- BAR CHART (MONTHLY MOCK → REAL TOTALS VIEW) --------
  const barData = {
    labels: ["Total", "Approved", "Pending"],
    datasets: [
      {
        label: "Subsidy Amount",
        data: [
          analytics.totalSubsidy,
          analytics.approvedAmount,
          analytics.totalSubsidy - analytics.approvedAmount,
        ],
        backgroundColor: "rgba(53, 162, 235, 0.5)",
      },
    ],
  };

  return (
    <Box sx={{ width: "100%", p: 2 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Dashboard Overview
      </Typography>

      {/* Statistic Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr 1fr" },
          gap: 3,
          mb: 3,
        }}
      >
        {stats.map((item, index) => (
          <Card key={index} sx={{ borderRadius: 3, boxShadow: 2 }}>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">
                {item.title}
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: "bold", mt: 1 }}>
                {item.value}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Charts */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
          width: "100%",
        }}
      >
        {/* Bar */}
        <Card sx={{ borderRadius: 3, p: 2, height: "100%", minHeight: 450, boxShadow: 2 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Subsidy Amount Overview
          </Typography>
          <Box sx={{ height: 350 }}>
            <Bar data={barData} options={chartOptions} />
          </Box>
        </Card>

        {/* Pie */}
        <Card sx={{ borderRadius: 3, p: 2, height: "100%", minHeight: 450, boxShadow: 2 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Application Status
          </Typography>
          <Box sx={{ height: 350 }}>
            <Pie data={pieData} options={chartOptions} />
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
