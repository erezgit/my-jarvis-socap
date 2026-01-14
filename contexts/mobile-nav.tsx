"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface MobileNavContextType {
  sidebarOpen: boolean;
  fileListOpen: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
  openFileList: () => void;
  closeFileList: () => void;
  toggleFileList: () => void;
  closeAll: () => void;
}

const MobileNavContext = createContext<MobileNavContextType | undefined>(undefined);

export function MobileNavProvider({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [fileListOpen, setFileListOpen] = useState(false);

  const openSidebar = useCallback(() => {
    setFileListOpen(false); // Close file list when opening sidebar
    setSidebarOpen(true);
  }, []);

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  const toggleSidebar = useCallback(() => {
    setFileListOpen(false);
    setSidebarOpen((prev) => !prev);
  }, []);

  const openFileList = useCallback(() => {
    setSidebarOpen(false); // Close sidebar when opening file list
    setFileListOpen(true);
  }, []);

  const closeFileList = useCallback(() => {
    setFileListOpen(false);
  }, []);

  const toggleFileList = useCallback(() => {
    setSidebarOpen(false);
    setFileListOpen((prev) => !prev);
  }, []);

  const closeAll = useCallback(() => {
    setSidebarOpen(false);
    setFileListOpen(false);
  }, []);

  return (
    <MobileNavContext.Provider
      value={{
        sidebarOpen,
        fileListOpen,
        openSidebar,
        closeSidebar,
        toggleSidebar,
        openFileList,
        closeFileList,
        toggleFileList,
        closeAll,
      }}
    >
      {children}
    </MobileNavContext.Provider>
  );
}

export function useMobileNav() {
  const context = useContext(MobileNavContext);
  if (context === undefined) {
    throw new Error("useMobileNav must be used within a MobileNavProvider");
  }
  return context;
}
