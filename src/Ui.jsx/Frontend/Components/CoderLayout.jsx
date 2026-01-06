import { Outlet } from "react-router-dom";
import Navbar from '.../'

function CoderLayout()  {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-700 via-black to-gray-800">
      <UiuxNavbar />
      <Outlet />
    </div>
  );
};

export default CoderLayout;
