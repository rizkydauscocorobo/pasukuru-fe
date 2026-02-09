import { StateCreator } from "zustand";

// Only client-side state now
interface CategoriesClientState {
  selectedCategoryId: string | null;
  isCreateModalOpen: boolean;
  isEditModalOpen: boolean;
  searchTerm: string;
  filters: {
    status: "active" | "inactive" | "all";
    sortBy: "name" | "createdAt";
  };
}

const initialState: CategoriesClientState = {
  selectedCategoryId: null,
  isCreateModalOpen: false,
  isEditModalOpen: false,
  searchTerm: "",
  filters: {
    status: "all",
    sortBy: "name",
  },
};

export interface CategoriesSlice extends CategoriesClientState {
  // State setters
  setSelectedCategoryId: (id: string | null) => void;

  // Modal actions
  openCreateModal: () => void;
  closeCreateModal: () => void;
  openEditModal: () => void;
  closeEditModal: () => void;

  // Search and filter actions
  setSearchTerm: (term: string) => void;
  setFilters: (filters: Partial<CategoriesClientState["filters"]>) => void;

  // Utility actions
  resetState: () => void;
  clearSearch: () => void;
}

export const createCategoriesSlice: StateCreator<CategoriesSlice> = (
  set,
  get
) => ({
  ...initialState,

  // State setters
  setSelectedCategoryId: (selectedCategoryId) =>
    set({ selectedCategoryId }, false),

  // Modal actions
  openCreateModal: () => set({ isCreateModalOpen: true }, false),

  closeCreateModal: () =>
    set(
      {
        isCreateModalOpen: false,
        selectedCategoryId: null,
      },
      false
    ),

  openEditModal: () => set({ isEditModalOpen: true }, false),

  closeEditModal: () =>
    set(
      {
        isEditModalOpen: false,
        selectedCategoryId: null,
      },
      false
    ),

  // Search and filter actions
  setSearchTerm: (searchTerm) => set({ searchTerm }, false),

  setFilters: (filters) =>
    set(
      (state) => ({
        filters: { ...state.filters, ...filters },
      }),
      false
    ),

  // Utility actions
  resetState: () => set(initialState, false),

  clearSearch: () =>
    set(
      {
        searchTerm: "",
        filters: initialState.filters,
      },
      false
    ),
});
