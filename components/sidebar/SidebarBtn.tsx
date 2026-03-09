"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IconDefinition } from "@fortawesome/fontawesome-svg-core"

interface SidebarBtnProps {
  icon: IconDefinition;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const SidebarBtn = ({ icon, label, isActive, onClick }:
  SidebarBtnProps
) => {
  return (
    <button
      onClick={onClick}
      className={'p-2 rounded-lg transition-colors ${isActive ? "bg-gray-500" : ""}'} aria-label={'Navigate to ${label}'}
    >
      <FontAwesomeIcon icon={icon} className="text-xl" />
    </button>
  );
};

export default SidebarBtn;