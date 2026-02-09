import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { CategoriesSlice, createCategoriesSlice } from "./slice";

export const useStore = create<CategoriesSlice>()(
  devtools(
    createCategoriesSlice,
    {
      name: "categories-store",
    }
  )
);
