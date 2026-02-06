import React from "react";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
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

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const stats = [
  { title: "Total Subsidy", value: "₹12,50,000" },
  { title: "Approved Amount", value: "₹8,20,000" },
  { title: "Pending Applications", value: "14" },
  { title: "Total Clients", value: "32" },
];

const barData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Subsidy Received",
      data: [20000, 35000, 50000, 40000, 65000, 80000],
    },
  ],
};

const pieData = {
  labels: ["Approved", "Pending", "Rejected"],
  datasets: [
    {
      data: [60, 25, 15],
    },
  ],
};

export default function Dashboard() {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Dashboard Overview
      </Typography>

      {/* Statistic Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {stats.map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="subtitle2" color="text.secondary">
                  {item.title}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: "bold", mt: 1 }}>
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 3, p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Monthly Subsidy Overview
            </Typography>
            <Bar data={barData} />
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Application Status
            </Typography>
            <Pie data={pieData} />
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
