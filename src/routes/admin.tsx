import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect } from "react";
import UserByEmail from "@components/User/UserByEmail";
import { userStore } from "@store/userStore";
import { getAllUsers } from "@services/adminServices";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { Stack, Typography, useTheme } from "@mui/material";
import UsersTable from "@components/User/UsersTable";

export const Route = createFileRoute("/admin")({
  loader: () => {
    const user = userStore.getState().user;
    if (!user) {
      throw redirect({
        to: "/auth",
      });
    }
  },
  component: AdminPage,
});

function AdminPage() {
  const theme = useTheme();

  const currentUser = userStore.getState().user;

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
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

  return (
    <Stack
      sx={{
        mx: "auto",
        mt: "100px",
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
          backgroundColor: "background.paper",
          backdropFilter: "blur(4px)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.18)",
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
            user
          </Typography>{" "}
          table
        </Typography>
      </Stack>
      <Stack
        sx={{
          position: "absolute",
          top: "110px",
          right: "2.5vw",
          gap: "10px",
          alignItems: "flex-end",
        }}
      >
        <UserByEmail />
      </Stack>
      <UsersTable />
    </Stack>
  );
}
