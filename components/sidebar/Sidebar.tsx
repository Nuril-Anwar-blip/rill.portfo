"use client";
import { useFullPage } from "@alvalens/react-fullpage-snap";
import SidebarHome from "./SidebarHome";

const Sidebar = () => {
  const { moveTo, activeIndex } = useFullPage();

  const handleNavigate = (index: number): void => {
    moveTo(index);
  };

  return (
    <div className="hidden md:flex fixed z-40 bg-gray-700 h-[50vh] w-20 flex-col justify-between items-center p-4 left-0 top-1/4 rounded-e-3xl">
      <SidebarHome
        activeIndex={activeIndex}
        onNavigate={handleNavigate}
      />
    </div>
  );
};

export default Sidebar;