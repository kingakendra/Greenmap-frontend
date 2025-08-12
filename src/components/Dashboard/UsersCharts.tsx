import { Box } from "@mui/material";
import { getAllUsers } from "@services/adminServices";
import { getAllPOIS } from "@services/poiServices";
import { poiSearchStore } from "@store/poiSearchStore";
import { userStore } from "@store/userStore";
import { useQuery } from "@tanstack/react-query";
import type { PieLabelProps } from "@typings/dashboard";
import React, { useEffect } from "react";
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

const UsersCharts = () => {
  const currentUser = userStore.getState().user;

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      console.log("begottem");
      if (!currentUser?.accessToken) {
        throw new Error("Could not authenticate.");
      }
      return await getAllUsers(currentUser.accessToken);
    },
    enabled: !!currentUser?.accessToken,
  });

  useEffect(() => {
    if (isError && error instanceof Error) {
      toast.error(error.message);
    }
  }, [isError, error]);

  const COLORS = ["#0088FE", "#FFBB28"];
  if (isLoading) return <Box>Loading users...</Box>;
  if (!data) return <Box>No user data available.</Box>;

  const numOfUsers = data.length;

  const usersData = data.reduce((acc, user) => {
    acc[user.role!] = (acc[user.role!] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const groupedData = Object.entries(usersData).map(([role, count]) => ({
    role,
    count,
  }));

  return (
    <Box>
      <Box sx={{ mt: "130px", ml: "40px" }}>
        Users in the database: {numOfUsers}
      </Box>
      <Box>
        <PieChart width={700} height={400}>
          <Pie
            data={groupedData}
            cx={420}
            cy={200}
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="count"
          >
            {groupedData.map((entry, index) => (
              <Cell
                key={`cell-${entry.role}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Legend
            formatter={(value, entry, index) => {
              return groupedData[index]?.role || value;
            }}
          />
        </PieChart>
      </Box>
    </Box>
  );
};

export default UsersCharts;
