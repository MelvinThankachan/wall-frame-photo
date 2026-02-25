import { create } from "zustand";
import { type WallType } from "@/types/wall";

type WallStoreType = {
  selectedWall: WallType | null;
  setSelectedWall: (wall: WallType) => void;
};

const initialWall: WallType | null = null;

const useSelectedWallStore = create<WallStoreType>((set) => ({
  selectedWall: initialWall,
  setSelectedWall: (selectedWall: WallType) => set({ selectedWall }),
}));

export default useSelectedWallStore;
