import { createFileRoute, redirect } from "@tanstack/react-router";
import { userStore } from "@store/userStore";
import {
  Box,
  Container,
  Link,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import ChangePasswordForm from "@components/Auth/ChangePasswordForm";

export const Route = createFileRoute("/profile")({
  loader: () => {
    const user = userStore.getState().user;
    if (!user) {
      throw redirect({
        to: "/auth",
      });
    }
  },
  component: ProfilePage,
});

function ProfilePage() {
  const theme = useTheme();
  const user = userStore.getState().user;

  return (
    <Stack sx={{ mx: "auto", mt: "100px" }}>
      <Typography
        variant="h1"
        sx={{
          fontWeight: 800,
          fontSize: "40px",
          fontFamily: "'Inter', sans-serif",
          width: "95vw",
          mx: "auto",
          textTransform: "uppercase",
          color: "text.primary",
        }}
      >
        Hello,{" "}
        <Typography
          sx={{
            background: theme.custom.gradientText,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            transition: "all .3s",
            display: "inline-block",
            fontSize: "inherit",
            fontWeight: 800,
            paddingTop: "1px",
            fontFamily: "inherit",
          }}
        >
          {user?.userName}
        </Typography>
      </Typography>
      <Stack sx={{ width: "95vw", mx: "auto", mt: "50px" }}>
        <ChangePasswordForm />
      </Stack>
    </Stack>
  );
}
