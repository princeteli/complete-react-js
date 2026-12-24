import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { MyShopContexProvider } from "./context/MyWebsite.jsx";

createRoot(document.getElementById("root")).render(
  <MyShopContexProvider>
    <App />
  </MyShopContexProvider>,
);
