import POIFormDialog from "@components/POI/POIFormDialog";
import POITable from "@components/POI/POITable";
import POITableFilterComp from "@components/POI/POITableFilterComp";
import { Stack, Typography, useTheme } from "@mui/material";
import { userStore } from "@store/userStore";
import { createFileRoute, redirect } from "@tanstack/react-router";
import POIPaginationComp from "@components/POI/POIPaginationComp";

export const Route = createFileRoute("/pois")({
  loader: () => {
    const user = userStore.getState().user;
    if (!user) {
      throw redirect({
        to: "/auth",
      });
    }
  },
  component: PoisPage,
});

function PoisPage() {
  const theme = useTheme();
  return (
    <Stack
      sx={{
        mx: "auto",
        mt: "100px",
        mb: "30px",
      }}
    >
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
            poi
          </Typography>{" "}
          table
        </Typography>
      </Stack>
      <Stack
        sx={{
          position: "fixed",
          top: "28px",
          right: "140px",
          gap: "10px",
          alignItems: "flex-end",
        }}
      >
        <POIFormDialog type="ADD" />
      </Stack>
      <Stack
        sx={{
          position: "absolute",
          top: "130px",
          right: "2.5vw",
          gap: "10px",
          alignItems: "flex-end",
        }}
      >
        <POITableFilterComp />
      </Stack>
      <POITable />
      <POIPaginationComp />
    </Stack>
  );
}
