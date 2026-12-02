"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Landmark } from "lucide-react";
import { m } from "motion/react";
import { menuItems } from "@/components/layout/navigation";
import { LUXURY_EASE } from "@/components/motion/MotionPrimitives";

export default function Sidebar() {
  const pathname = usePathname();

  // Whether the mouse is currently over the sidebar
  const [isHovered, setIsHovered] = useState(false);

  // Whether the user manually collapsed the sidebar
  const [manuallyCollapsed, setManuallyCollapsed] =
    useState(false);

  /*
   * If the user clicks Collapse, we want the sidebar
   * to collapse immediately even though the mouse is
   * still technically inside the sidebar.
   */
  const [ignoreHover, setIgnoreHover] =
    useState(false);

  /*
   * Sidebar is expanded when:
   *
   * 1. Mouse is hovering AND hover isn't ignored
   * OR
   * 2. User hasn't manually collapsed it
   *
   * This gives us the desired hover behavior.
   */
  const expanded =
    !manuallyCollapsed ||
    (isHovered && !ignoreHover);

  const handleMouseEnter = () => {
    setIsHovered(true);

    /*
     * Once the mouse leaves and comes back,
     * hover is allowed to expand the sidebar again.
     */
    setIgnoreHover(false);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);

    /*
     * Once the mouse leaves, remove the temporary
     * manual-collapse lock.
     */
    setIgnoreHover(false);
  };

  const handleCollapse = () => {
    /*
     * Collapse immediately.
     */
    setManuallyCollapsed(true);

    /*
     * Ignore the current hover state so the sidebar
     * doesn't immediately open again.
     */
    setIgnoreHover(true);
  };

  const handleExpand = () => {
    setManuallyCollapsed(false);
    setIgnoreHover(false);
  };

  const handleToggle = () => {
    if (expanded) {
      handleCollapse();
    } else {
      handleExpand();
    }
  };

  return (
    <aside
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative hidden h-screen shrink-0 overflow-visible bg-[#0c1725] text-white transition-[width] duration-150 ease-out lg:flex lg:flex-col ${
        expanded ? "w-[272px]" : "w-[82px]"
      }`}
    >
      {/* LOGO */}
      <div
        className={`flex shrink-0 items-center py-7 transition-[padding] duration-150 ease-out ${
          expanded
            ? "justify-start px-6"
            : "justify-center px-3"
        }`}
      >
        <Link
          href="/"
          className={`flex items-center ${
            expanded ? "gap-3" : "justify-center"
          }`}
        >
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#c79a45] transition hover:bg-white/10"
            aria-label="Colombo Dining & Events Guide"
          >
            <Landmark className="h-6 w-6 text-[#d2a64d]" />
          </div>

          {expanded && (
            <div className="min-w-0 whitespace-nowrap">
              <span className="font-serif text-[24px] leading-tight">
                Colombo
              </span>

              <p className="text-sm tracking-wide text-[#d2a64d]">
                Dining & Events Guide
              </p>
            </div>
          )}
        </Link>
      </div>

      {/* NAVIGATION */}
      <nav aria-label="Main navigation" className="min-h-0 flex-1 overflow-y-auto px-3">
        <div className="space-y-1 pb-3">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.label}
                href={item.href}
                title={!expanded ? item.label : undefined}
                aria-current={isActive ? "page" : undefined}
                className={`group relative flex items-center rounded-xl transition-colors duration-150 ${
                  expanded
                    ? "gap-4 px-4 py-3"
                    : "justify-center px-3 py-3.5"
                } ${
                  isActive
                    ? "text-white"
                    : "text-[#e2e8f0] hover:bg-white/10 hover:text-white"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="sidebar-active-pill"
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                    className="absolute inset-0 -z-10 rounded-xl bg-[#8b682b] shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 h-5 w-5 shrink-0 transition-transform duration-150 group-hover:scale-105" />

                {expanded && (
                  <div className="relative z-10 min-w-0 whitespace-nowrap">
                    <div className="text-[15px] font-medium">
                      {item.label}
                    </div>

                    {item.description && (
                      <div className={`mt-0.5 text-xs ${isActive ? "text-white/90" : "text-[#b8c2cf]"}`}>
                        {item.description}
                      </div>
                    )}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* BOTTOM CONTROLS */}
      <div className="shrink-0 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={handleToggle}
          className={`flex w-full items-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white ${
            expanded
              ? "gap-4 px-4 py-3"
              : "justify-center px-3 py-3.5"
          }`}
          aria-label={
            expanded ? "Collapse sidebar" : "Expand sidebar"
          }
          title={
            expanded ? "Collapse sidebar" : "Expand sidebar"
          }
        >
          {expanded ? (
            <>
              <ChevronLeft className="h-5 w-5 shrink-0" />

              <span className="whitespace-nowrap text-sm font-medium">
                Collapse menu
              </span>
            </>
          ) : (
            <ChevronRight className="h-5 w-5 shrink-0" />
          )}
        </button>
      </div>
    </aside>
  );
}
