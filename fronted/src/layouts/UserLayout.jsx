
import React from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import Sidebar from "../components/common/Sidebar";

const UserLayout = () => {
  return (
    <div className="user-layout">
      <Header userName="User" />

      <div className="layout-body">
        <Sidebar role="user" />

        <main className="main-content">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default UserLayout;
