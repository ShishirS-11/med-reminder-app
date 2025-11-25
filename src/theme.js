// src/theme.js
import { createTheme } from "@mui/material/styles";

export const createAppTheme = (mode = "light") =>
  createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            primary: { main: "#1976d2" },
            background: {
              default: "transparent",
              paper: "rgba(255,255,255,0.95)",
            },
          }
        : {
            primary: { main: "#90caf9" },
            background: {
              default: "transparent",
              paper: "rgba(18,18,18,0.95)",
            },
          }),
    },
    typography: {
      fontFamily: '"Poppins","Inter",sans-serif',
      h4: { fontWeight: 700 },
      h5: { fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 20,
          },
        },
      },
    },
  });
