// src/Layouts/PublicLayout.jsx
import { Outlet } from "react-router-dom";

import Header from "../Components/Common/Header";
import Footer from "../Components/Common/Footer";

export default function PublicLayout() {
    return (
        <div className="public-layout">
            <Header />

            <main className="public-content">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}
