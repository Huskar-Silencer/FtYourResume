import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Lang = 'zh' | 'en';

interface LanguageStore {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
}

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set) => ({
      lang: 'zh',
      setLang: (lang) => set({ lang }),
      toggle: () => set((s) => ({ lang: s.lang === 'zh' ? 'en' : 'zh' })),
    }),
    {
      name: 'ftyourresume-lang',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
