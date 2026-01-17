import { createBrowserRouter } from "react-router-dom";

import PublicLayout from "../Layouts/PublicLayout";
import AdminLayout from "../Layouts/AdminLayout";

// Public Pages
import HomePage from "../Pages/Public/HomePage";
import Login from "../Pages/Public/Login";
import Register from "../Pages/Public/Register";
import DietPlanForm from "../Pages/User/DietPlanForm";
import DietPlanTable from "../Pages/User/DietPlanTable"; 
import Dashboard from "../Pages/Admin/Dashboard";
import AdminLogin from "../Pages/Admin/AdminLogin";
import AdminRegister from "../Pages/Admin/AdminRegister";
import Users from "../Pages/Admin/Users";
import DietPlans from "../Pages/Admin/DietPlans";
import Food from "../Pages/Admin/Food";
import Reports from "../Pages/Admin/Report";
import AdminProfile from "../Pages/Admin/AdminProfile";
import AdminBody from "../Components/Admin/AdminBody";


 
const router = createBrowserRouter([
    {
        path: "/",
        element: <PublicLayout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "login", element: <Login /> },
            { path: "register", element: <Register /> },
            { path: "diet-plan", element: <DietPlanForm /> },
            { path: "diet-plan-table", element: <DietPlanTable /> },
        ],
    },

    // ADMIN AUTH
    { path: "/admin/login", element: <AdminLogin /> },
    { path: "/admin/register", element: <AdminRegister /> },
    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            { index: true, element: <Dashboard /> }, 
            { path: "dashboard", element: <Dashboard /> },
            { path: "users", element: <Users /> },
            { path: "diet-plans", element: <DietPlans /> },
            { path: "food", element: <Food /> },
            { path: "reports", element: <Reports /> },
            { path: "profile", element: <AdminProfile /> },
            
        ],
      
    },
]);

export default router;
