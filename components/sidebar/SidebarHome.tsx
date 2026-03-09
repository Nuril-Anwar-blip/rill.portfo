"use client"

import {
  faHome,
  faUser,
  faFolderOpen,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons"
import { IconDefinition } from "@fortawesome/fontawesome-svg-core"
import SidebarLink from "./SidebarLink"

interface NavItem {
  anchor: string;
  icon: IconDefinition;
  index: number;
}

const NAV_ITEMS: NavItem[] = [
  { anchor: "home", icon: faHome, index: 0 },
  { anchor: "about", icon: faUser, index: 1 },
  { anchor: "project", icon: faFolderOpen, index: 2 },
  { anchor: "contact", icon: faEnvelope, index: 3 },
];

interface SidebarHomeProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
}

const SidebarHome = ({ activeIndex, onNavigate }: SidebarHomeProps) => {
  return (
    <ul
      id="sidebar"
      className="flex flex-col justify-evenly items-center h-full text-grey-50"
    >
      {NAV_ITEMS.map(({ anchor, icon, index }) => (
        <SidebarLink
          key={anchor}
          anchor={anchor}
          icon={icon}
          index={index}
          isActive={activeIndex === index}
          onClick={onNavigate}
        />
      ))}

    </ul>
  );
};

export default SidebarHome;