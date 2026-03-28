

// src/mwstack-brand/mui-theme/themes/dark.ts
import { colors } from "../tokens/colors";
import { typography } from "../tokens/typography";
import { spacing } from "../tokens/spacing";
import { radius } from "../tokens/radius";
import { shadows } from "../tokens/shadows";
import { createTheme } from "@mui/material";

    


export const darkTheme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#42A5F5",
      gradient:  "linear-gradient(135deg, #0d47a1, #1976d2)",
    },

    secondary: {
      main: "#FF5252",
    },

    background: {
      default: "#0B2545",
      paper: "#102A43",
    },

    text: {
      primary: "#ffffff",
      secondary: "#9FB3C8",
    },
  },

  shape: {
    borderRadius: 12,
  },
});