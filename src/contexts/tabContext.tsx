"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

interface TabContextProps {
  activeTab: number | null;
  toggleTab: (index: number) => void;
}

const TabContext = createContext<TabContextProps | undefined>(undefined);

export function useTab() {
  const context = useContext(TabContext);
  if (!context) {
    throw new Error("useTab debe usarse dentro de TabProvider");
  }
  return context;
}

export function TabProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<number | null>(null);

  const toggleTab = (index: number) => {
    setActiveTab(activeTab === index ? null : index);
  };

  return (
    <TabContext.Provider value={{ activeTab, toggleTab }}>
      {children}
    </TabContext.Provider>
  );
}