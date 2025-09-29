import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);




  return (


    <div className="w-full flex flex-col lg:flex-row h-screen p-2 md:p-4 bg-[#f4f2f3] ">
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="absolute top-2 left-4 z-50 lg:hidden bg-white p-2 rounded-full shadow-md"
      >
        <Menu />
      </button>

      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="w-full lg:w-[85%] gap-4 flex flex-col mt-10 lg:mt-0 p-2 ">
        <Header />
        <main className=" p-1 py-2 md:p-4 overflow-auto bg-[#f4f2f4] rounded-tl-2xl lg:rounded-none">
          <Outlet />
        </main>
      </div>

    </div>

  );
};

export default Dashboard;
