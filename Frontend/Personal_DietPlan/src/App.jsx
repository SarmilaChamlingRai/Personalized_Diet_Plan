import { Outlet } from "react-router-dom";

// Global styles
import "./Styles/HomePage.css";
import "./Styles/admin.css";

export default function App() {
  return (
    <div className="app-container">
      <Outlet />
    </div>
  );
}
