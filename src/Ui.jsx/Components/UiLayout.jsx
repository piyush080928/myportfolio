import { Outlet } from "react-router-dom";
import UiuxNavbar from "./UiuxNavbar";

function UiLayout() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-gray-700 via-black to-gray-800">
      {/* Persistent Navbar */}
      <UiuxNavbar />

      {/* Page Content */}
      <main className="pt-6 sm:pt-10">
        <Outlet />
      </main>
    </div>
  );
}

export default UiLayout;
