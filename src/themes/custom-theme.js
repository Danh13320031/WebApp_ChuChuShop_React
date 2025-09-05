import { createTheme } from "@mui/material";
import customColor from "./custom-color";
import customBreakpoint from "./custom-breakpoint";
import customTypo from "./custom-typo";

const theme = createTheme({
  palette: customColor,
  typography: customTypo,
  breakpoints: customBreakpoint,
});

export default theme;
