import { create } from "zustand";
export const usePlayListStore = create((set) => ({
  videoData: null,
  playListId: null,
  setVideoData: (videoData) => set({ videoData }),
  setPlayListId: (playListId) => set({ playListId }),
}));
export const userNameStore = create((set) => ({
  userName: null,
  setUserName: (userName) => set({ userName }),
}));
