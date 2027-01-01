"use client";

import { createContext, useContext } from "react";

export type SiteContextValue = {
  openGithubSheet: () => void;
  filterOpen: boolean;
  openFilterDrawer: () => void;
  selectedFilters: string[];
  allActive: boolean;
  toggleFilter: (filter: string) => void;
  clearFilters: () => void;
};

export const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const value = useContext(SiteContext);
  if (!value) {
    throw new Error("useSite must be used within SiteShell");
  }
  return value;
}
