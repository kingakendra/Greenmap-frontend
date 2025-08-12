import POICharts from "@components/Dashboard/POICharts";
import UsersCharts from "@components/Dashboard/UsersCharts";
import { Box, Stack, Typography, useTheme } from "@mui/material";
import { getAllPOIS } from "@services/poiServices";
import { poiSearchStore } from "@store/poiSearchStore";
import { userStore } from "@store/userStore";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import type { PieLabelProps } from "@typings/dashboard";
import { useEffect } from "react";
import { toast } from "react-toastify";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const Route = createFileRoute("/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  const theme = useTheme();
  return (
    <Stack sx={{ mb: "100px" }}>
      <Stack
        direction={"row"}
        sx={{
          position: "fixed",
          top: "15px",
          left: "2.5vw",
          height: "59px",
          px: "20px",
          alignItems: "center",
          textAlign: "center",
          borderRadius: "20px",
          zIndex: 30,
          backgroundColor: `${theme.palette.background.paper}`,
          backdropFilter: "blur(4px)",
          boxShadow: "0 4px 24px -3px rgba(0, 0, 0, 0.18)",
          // border: `2px solid ${theme.palette.background.default}`,
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontWeight: 800,
            fontSize: "40px",
            fontFamily: "'Inter', sans-serif",
            mx: "auto",
            textTransform: "uppercase",
            color: "text.primary",
          }}
        >
          <Typography
            sx={{
              background: theme.custom.gradientText,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              transition: "all .3s",
              display: "inline-block",
              fontWeight: 800,
              fontSize: "inherit",
              paddingTop: "1px",
              fontFamily: "inherit",
            }}
          >
            dashboard
          </Typography>{" "}
        </Typography>
      </Stack>
      <POICharts />
      <UsersCharts />
    </Stack>
  );
}
