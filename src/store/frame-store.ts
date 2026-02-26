import { create } from "zustand";
import { type FrameType } from "@/types/frame";

type FrameStoreType = {
    frames: FrameType[];
    addFrame: (frame: FrameType) => void;
    updateFrame: (id: string, updates: Partial<FrameType>) => void;
    removeFrame: (id: string) => void;
};

const useFrameStore = create<FrameStoreType>((set) => ({
    frames: [],
    addFrame: (frame) => set((state) => ({ frames: [...state.frames, frame] })),
    updateFrame: (id, updates) =>
        set((state) => ({
            frames: state.frames.map((f) => (f.id === id ? { ...f, ...updates } : f)),
        })),
    removeFrame: (id) =>
        set((state) => ({
            frames: state.frames.filter((f) => f.id !== id),
        })),
}));

export default useFrameStore;
