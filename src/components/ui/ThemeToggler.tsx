import { Box, Button, Stack, useTheme } from "@mui/material";
import { themeStore } from "@store/themeStore";
import React from "react";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import LightModeIcon from "@mui/icons-material/LightMode";

const ThemeToggler = () => {
  const toggleTheme = themeStore((state) => state.toggleTheme);
  const mode = themeStore((state) => state.themeMode);
  const theme = useTheme();

  return (
    <Box sx={{ position: "fixed", top: "26px", right: "2.5vw", zIndex: 100 }}>
      <Stack
        onClick={toggleTheme}
        sx={{
          borderRadius: "25px",
          height: "42px",
          width: "90px",
          backgroundColor: "background.paper",
          justifyContent: "center",
          cursor: "pointer",
          borderBottom: `3px solid ${theme.palette.primary.main}`,
        }}
      >
        <Stack
          sx={{
            height: "34px",
            width: "34px",
            borderRadius: "100%",
            backgroundColor: "background.default",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: mode === "dark" ? "52px" : "4px",
            transition: "all .3s",
          }}
        >
          {mode === "light" ? (
            <NightsStayIcon sx={{ color: "black" }} />
          ) : (
            <LightModeIcon sx={{ color: "yellow" }} />
          )}
        </Stack>
      </Stack>
    </Box>
  );
};

export default ThemeToggler;
