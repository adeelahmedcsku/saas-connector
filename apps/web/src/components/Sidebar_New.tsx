import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Grid3X3, Link2, ShoppingBag, Settings, ChartLine } from "lucide-react";
import { useLayout } from "../context/LayoutContext";

type Item = { to: string; label: string; icon: React.ReactNode; badge?: string };

const NAV_ITEMS: Item[] = [
  { to: "/",           label: "Dashboard",  icon: <LayoutDashboard className="h-5 w-5" /> },
  { to: "/platforms",  label: "Platforms",  icon: <Grid3X3 className="h-5 w-5" />, badge: "New" },
  { to: "/connections",label: "Connections",icon: <Link2 className="h-5 w-5" /> },
  { to: "/orders",     label: "Orders",     icon: <ShoppingBag className="h-5 w-5" /> },
  { to: "/analytics",  label: "Analytics",  icon: <ChartLine className="h-5 w-5" /> },
  { to: "/settings",   label: "Settings",   icon: <Settings className="h-5 w-5" /> },
];

const Sidebar: React.FC = () => {
  const { sidebarCollapsed, mobileSidebarOpen, setMobileSidebarOpen } = useLayout();

  const widthClass = sidebarCollapsed ? "w-[90px]" : "w-[280px]";
  const labelHidden = sidebarCollapsed ? "xl:hidden" : "";

  return (
    <>
      {/* Overlay for mobile */}
      <div
        onClick={() => setMobileSidebarOpen(false)}
        className={`${mobileSidebarOpen ? "block" : "hidden"} fixed inset-0 z-[900] bg-black/50 xl:hidden`}
      />

      <aside
        className={`fixed left-0 top-0 z-[1000] h-screen border-r border-gray-200 bg-white px-4 py-6 transition-all duration-300 dark:border-gray-800 dark:bg-black
        ${widthClass}
        ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        xl:translate-x-0`}
        aria-label="Sidebar"
      >
        {/* Brand */}
        <div className={`flex items-center ${sidebarCollapsed ? "justify-center" : "justify-between"} pb-6`}>
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2">
              <img src="https://dummyimage.com/28x28/000/fff.png&text=T" className="h-7 w-7 rounded" />
              <span className="text-base font-semibold text-gray-900 dark:text-white">TailAdmin-ish</span>
            </div>
          )}
          {sidebarCollapsed && (
            <img src="https://dummyimage.com/28x28/000/fff.png&text=T" className="h-7 w-7 rounded" />
          )}
        </div>

        {/* Nav */}
        <nav className="no-scrollbar flex h-[calc(100vh-90px)] flex-col overflow-y-auto">
          <h3 className={`mb-3 select-none text-[11px] uppercase tracking-wide text-gray-400 ${labelHidden}`}>Menu</h3>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    [
                      "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
                      isActive
                        ? "bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-white"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white",
                    ].join(" ")
                  }
                  onClick={() => setMobileSidebarOpen(false)}
                >
                  <span className="shrink-0 text-gray-500 group-hover:text-gray-800 dark:text-gray-400 dark:group-hover:text-white">
                    {item.icon}
                  </span>
                  <span className={`flex-1 ${labelHidden}`}>{item.label}</span>
                  {!!item.badge && (
                    <span className={`absolute right-3 rounded-md bg-orange-500 px-2 py-0.5 text-[10px] font-medium text-white ${labelHidden}`}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Promo (optional) */}
          <div className={`mt-auto rounded-2xl bg-gray-50 p-4 text-center dark:bg-white/[0.03] ${labelHidden}`}>
            <h4 className="mb-1 font-semibold text-gray-900 dark:text-white">Need Pro?</h4>
            <p className="mb-3 text-xs text-gray-500 dark:text-gray-400">Unlock extra components & pages.</p>
            <a
              href="#"
              className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Upgrade
            </a>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
