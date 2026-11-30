import { create } from "zustand";

export type EnvId = string;
export type TimeRange = "15m" | "1h" | "3h" | "12h" | "24h" | "7d";

interface SelectionState {
  selectedEnvIds: EnvId[];
  region: string;
  timeRange: TimeRange;
  searchKey: string;
  searchValue: string;
  setSelectedEnvIds: (ids: EnvId[]) => void;
  setRegion: (region: string) => void;
  setTimeRange: (range: TimeRange) => void;
  setSearchKey: (key: string) => void;
  setSearchValue: (value: string) => void;
}

export const useSelectionStore = create<SelectionState>()((set) => ({
  selectedEnvIds: [],
  region: "us-east-1",
  timeRange: "1h",
  searchKey: "",
  searchValue: "",
  setSelectedEnvIds: (ids) => set({ selectedEnvIds: ids }),
  setRegion: (region) => set({ region }),
  setTimeRange: (timeRange) => set({ timeRange }),
  setSearchKey: (searchKey) => set({ searchKey }),
  setSearchValue: (searchValue) => set({ searchValue }),
}));
