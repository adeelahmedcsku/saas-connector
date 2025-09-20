import React from "react";
import { useLayout } from "../context/LayoutContext";

const MainContent: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { sidebarCollapsed } = useLayout();

  // Push content to the right so it doesn't sit under the fixed sidebar
  const marginLeft = sidebarCollapsed ? "xl:ml-[90px]" : "xl:ml-[280px]";

  return (
    <main className={`${marginLeft} min-h-screen bg-gray-50 p-3 md:p-5 dark:bg-gray-950`}>
      <div className="mx-auto max-w-[1600px]">{children}</div>
    </main>
  );
};

export default MainContent;
