'use client';

import React from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface SidebarAccordionProps {
  title: string;
  tooltip: string;
  icon: React.ReactNode;
  badge: React.ReactNode;
  isOpen: boolean;
  isCollapsed: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export default function SidebarAccordion({
  title,
  tooltip,
  icon,
  badge,
  isOpen,
  isCollapsed,
  onToggle,
  children,
}: SidebarAccordionProps) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div
        onClick={() => !isCollapsed && onToggle()}
        className={`p-2.5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition ${
          isOpen ? 'border-b border-slate-100 bg-slate-50/40' : ''
        } ${isCollapsed ? 'justify-center' : ''}`}
        title={tooltip}
      >
        <div className="flex items-center space-x-2 overflow-hidden">
          {icon}
          {!isCollapsed && <span className="text-xs font-bold text-slate-800 truncate">{title}</span>}
        </div>

        {!isCollapsed && (
          <div className="flex items-center space-x-1.5 flex-shrink-0">
            {badge}
            {isOpen ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            )}
          </div>
        )}
      </div>

      {!isCollapsed && isOpen && children}
    </div>
  );
}
