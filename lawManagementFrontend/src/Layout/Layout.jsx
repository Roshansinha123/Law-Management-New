import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Component/Navbar";

const Layout = () => {
  return (
    <>
      <div className="bg-[#FAFAFA]">
        <Navbar />
        <div>
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Layout;
