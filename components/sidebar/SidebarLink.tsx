"use client"

import { IconDefinition } from "@fortawesome/fontawesome-svg-core"
import SidebarBtn from "./SidebarBtn"

interface SidebarLinkProps {
  anchor: string;
  icon: IconDefinition;
  index: number;
  isActive: boolean;
  onClick: (index: number) => void;
}

const SidebarLink = ({
  anchor,
  icon,
  index,
  isActive,
  onClick,
}: SidebarLinkProps) => {
  return (
    <li
      data-menuanchor={anchor}
      className={anchor === "home" ? "active" : ""}
    >
      <SidebarBtn
        icon={icon}
        label={anchor}
        isActive={isActive}
        onClick={() => onClick(index)}
      />
    </li>
  );
};

export default SidebarLink;