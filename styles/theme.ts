import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Theme {
    custom: {
      gradientText: string;
    };
  }

  interface ThemeOptions {
    custom?: {
      gradientText?: string;
    };
  }
}

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#ffffffff",
      paper: "#f8f8f8ff",
    },
    primary: {
      main: "#ef6e43ff",
      light: "#f59c0cc5",
      dark: "#f1bd6aff",
    },
    secondary: {
      main: "#1976d2",
    },
    text: {
      primary: "#000000",
    },
  },
  custom: {
    gradientText: "linear-gradient(180deg, #EF4643, #F59D0C)",
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#1c1c1cff",
      paper: "#2b2b2bff",
    },
    primary: {
      main: "#12B97F",
      light: "#31efacff",
      dark: "#51e3b0ff",
    },
    secondary: {
      main: "#1976d2",
    },
    text: {
      primary: "#ffffff",
    },
  },
  custom: {
    gradientText: "linear-gradient(180deg, #12B97F, lightgreen)",
  },
});
