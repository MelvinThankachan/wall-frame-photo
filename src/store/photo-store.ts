import { create } from "zustand";
import { type PhotoType } from "@/types/photo";

type PhotoStoreType = {
  selectedPhoto: PhotoType | null;
  setSelectedPhoto: (photo: PhotoType) => void;
};

const initialPhoto: PhotoType | null = null;

const useSelectedPhotoStore = create<PhotoStoreType>((set) => ({
  selectedPhoto: initialPhoto,
  setSelectedPhoto: (selectedPhoto: PhotoType) => set({ selectedPhoto }),
}));

export default useSelectedPhotoStore;
