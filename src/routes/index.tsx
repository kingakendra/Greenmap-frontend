import { Stack, Typography, useTheme } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const theme = useTheme();

  return (
    <Stack
      sx={{
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        pt: "250px",
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontWeight: 800,
          fontSize: "60px",
          fontFamily: "'Inter', sans-serif",
          width: "95vw",
          mx: "auto",
          textTransform: "uppercase",
          color: "text.primary",
        }}
      >
        Welcome to{" "}
        <Typography
          sx={{
            background: theme.custom.gradientText,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            transition: "all .3s",
            display: "inline-block",
            fontWeight: 800,
            fontSize: "60px",
            paddingTop: "1px",
            fontFamily: "inherit",
          }}
        >
          greenmap
        </Typography>
        !
      </Typography>
    </Stack>
  );
}
