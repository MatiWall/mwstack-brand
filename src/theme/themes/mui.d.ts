

import { Palette, PaletteOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    primary: Palette & { gradient?: string };
    secondary: Palette & { gradient?: string };
  }
  interface PaletteOptions {
    primary?: PaletteOptions & { gradient?: string };
    secondary?: PaletteOptions & { gradient?: string };
  }
}