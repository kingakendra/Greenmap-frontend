import { Box } from "@mui/material";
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

const POICharts = () => {
  const currentUser = userStore.getState().user;
  const currentPage = poiSearchStore((state) => state.currentPage);
  const sort = poiSearchStore((state) => state.sort);
  let openOnWeekends = 0;

  const { data, error, isError } = useQuery({
    queryKey: ["pois"],
    queryFn: async () => {
      if (!currentUser?.accessToken) {
        throw new Error("Could not authenticate.");
      } else {
        console.log(data);

        return await getAllPOIS({
          accessToken: currentUser.accessToken,
          paginationProps: { page: currentPage - 1, size: 1000, sort },
        });
      }
    },
    enabled: !!currentUser?.accessToken,
  });

  useEffect(() => {
    if (isError && error instanceof Error) {
      toast.error(error.message);
    }
  }, [isError, error]);

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: PieLabelProps) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
    const y = cy + radius * Math.sin(-(midAngle ?? 0) * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
      >
        {`${((percent ?? 1) * 100).toFixed(0)}%`}
      </text>
    );
  };

  const RADIAN = Math.PI / 180;
  const OPEN_ON_WEEKENDS_COLORS = ["#12B97F", "#EF6E43"];

  const checkIfOpenOnWeekends = ({
    openingTimes,
  }: {
    openingTimes: string;
  }) => {
    const days = openingTimes.split(" ");
    if (
      days[0].endsWith("Sun") ||
      days[0].endsWith("Sat") ||
      days[0] === "Daily"
    ) {
      openOnWeekends += 1;
    }
  };

  function getRandomHexColor() {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    return "#" + randomColor.padStart(6, "0");
  }

  data.pointOfInterests.forEach((poi) => {
    checkIfOpenOnWeekends({ openingTimes: poi.openingHours });
  });

  const numOfPois = data.pointOfInterests.length;

  const notOpenOnWeekends = data.pointOfInterests.length - openOnWeekends;
  const openOnWeekendsData = [
    { name: "Open on weekends", value: openOnWeekends },
    { name: "Closed on weekends", value: notOpenOnWeekends },
  ];

  const counts = data.pointOfInterests.reduce((acc, item) => {
    const key = item.subCategory;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const numOfGroupsData = Object.entries(counts).map(
    ([groupName, count, color]) => ({
      groupName,
      count,
      color: getRandomHexColor(),
    })
  );

  return (
    <Box>
      <Box sx={{ mt: "130px", ml: "40px" }}>
        POIS in the database: {numOfPois}
      </Box>
      <Box>
        <PieChart width={400} height={400}>
          <Pie
            data={openOnWeekendsData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {openOnWeekendsData.map((entry, index) => (
              <Cell
                key={`cell-${entry.name}`}
                fill={
                  OPEN_ON_WEEKENDS_COLORS[
                    index % OPEN_ON_WEEKENDS_COLORS.length
                  ]
                }
              />
            ))}
          </Pie>

          <Legend />
        </PieChart>
      </Box>
      <Box sx={{ overflow: "visible" }}>
        <BarChart
          width={1200}
          height={500}
          data={numOfGroupsData}
          margin={{
            top: 5,
            right: 30,
            left: 80,
            bottom: 100,
          }}
          barSize={20}
        >
          <XAxis
            dataKey="groupName"
            scale="point"
            angle={-45}
            textAnchor="end"
            padding={{ left: 10, right: 10 }}
          />
          <YAxis />
          <Tooltip />
          <CartesianGrid strokeDasharray="3 3" />
          <Bar dataKey="count">
            {numOfGroupsData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </Box>
    </Box>
  );
};

export default POICharts;
