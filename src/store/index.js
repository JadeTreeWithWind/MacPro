import { create } from "zustand";
import { MACBOOK_COLORS, SCREEN_SIZES } from "../constants";

const DEFAULT_TEXTURE = "/videos/feature-1.webm";

const useMacbookStore = create((set) => ({
  color: MACBOOK_COLORS.SPACE_BLACK,
  setColor: (color) => set({ color }),

  scale: SCREEN_SIZES.SIZE_16,
  setScale: (scale) => set({ scale }),

  texture: DEFAULT_TEXTURE,
  setTexture: (texture) => set({ texture }),

  reset: () =>
    set({
      color: MACBOOK_COLORS.SPACE_BLACK,
      scale: SCREEN_SIZES.SIZE_16,
      texture: DEFAULT_TEXTURE,
    }),
}));

export default useMacbookStore;
