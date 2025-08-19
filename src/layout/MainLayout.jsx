import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "src/components/Footer";
import Navbar from "src/components/Navbar";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <Outlet />

      <Footer />
    </>
  );
};

export default MainLayout;
