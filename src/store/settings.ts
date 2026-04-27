import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  backgroundColor: string;
  apiKey: string;
  setBackgroundColor: (color: string) => void;
  setApiKey: (key: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      backgroundColor: 'bg-zinc-950', // 預設深色背景
      apiKey: '',
      setBackgroundColor: (color) => set({ backgroundColor: color }),
      setApiKey: (key) => set({ apiKey: key }),
    }),
    {
      name: 'civ-vii-settings', // 儲存於 localStorage 的 key 名稱
    }
  )
);
