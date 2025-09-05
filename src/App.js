import { Box } from "@mui/material";
import { useRoutes } from "react-router-dom";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "./App.css";
import routes from "./routes/route";

function App() {
  const router = useRoutes(routes);

  return (
    <Box className="app" id="app">
      {router}
    </Box>
  );
}

export default App;
