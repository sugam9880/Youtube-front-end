import { create } from "zustand";
import { persist } from "Zustand/middleware";

// export const useVideoStore = create(
//   persist((set) => ({
//     videoData: null,
//     setVideoDATA: (videoData) => set({ videoData }),
//   })),
// );

export const useVideoStore = create(
  persist(
    (set) => ({
      videoData: null,
      setVideoDATA: (videoData) => set({ videoData }),
    }),
    {
      name: "video-storage",
    },
  ),
);
