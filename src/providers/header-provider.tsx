"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface HeaderContextType {
  headers: ReactNode;
  setHeaders: (headers: ReactNode) => void;
  clearHeaders: () => void;
}

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

export const HeaderProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [headers, setHeaders] = useState<ReactNode>(null);

  const clearHeaders = () => setHeaders(null);

  return (
    <HeaderContext.Provider value={{ headers, setHeaders, clearHeaders }}>
      {children}
    </HeaderContext.Provider>
  );
};

export const useHeaders = () => {
  const context = useContext(HeaderContext);
  if (context === undefined) {
    throw new Error("useHeaders must be used within a HeaderProvider");
  }
  return context;
};