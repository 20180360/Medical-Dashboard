import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";


const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <Navbar/>

      {/* Content */}
      <main className="max-w-7xl mx-auto p-6">
        <Outlet />
      </main>

    </div>
  );
};

export default DashboardLayout;