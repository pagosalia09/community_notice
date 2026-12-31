
import React from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";
import Footer from "../components/common/Footer";

const AdminLayout = () => {
  return (
    <div className="app-layout admin-layout">
      <Header />

      <div className="layout-body">
        <Sidebar role="admin" />

        <main className="main-content">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default AdminLayout;
