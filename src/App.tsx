import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "mapbox-gl/dist/mapbox-gl.css";
import { Button } from "@mui/material";
import { themeStore } from "@store/themeStore";

function App() {
  const toggleTheme = themeStore((state) => state.toggleTheme);

  return (
    <div>
      <ToastContainer />
    </div>
  );
}

export default App;
