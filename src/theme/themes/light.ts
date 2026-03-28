


import { colors } from "../tokens/colors";

import { typography } from "../tokens/typography";
import { spacing } from "../tokens/spacing";
import { radius } from "../tokens/radius";
import { shadows } from "../tokens/shadows";
import { createTheme } from "@mui/material";

export const lightTheme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#1976D2",
      gradient: "linear-gradient(135deg, #2196f3, #21cbf3)",
    },

    secondary: {
      main: "#E53935",
    },

    background: {
      default: "#F4F6F8",
      paper: "#ffffff",
    },

    success: {
      main: "#2E7D32",
    },

    warning: {
      main: "#ED6C02",
    },
  },

  shape: {
    borderRadius: 12,
  },

  typography: {
    fontFamily: "Inter, Roboto, sans-serif",

    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
});