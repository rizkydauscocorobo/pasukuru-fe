export interface getCategoriesParam {
  page?: number;
  limit?: number;
  searchFieldName?: string; // comma-separated field names
  searchQuery?: string; // comma-separated search terms
  orderByField?: string;
  orderByDirection?: 'ASC' | 'DESC';
}

export interface getCategoryParam {
  id: number;
}

export interface createCategoryParam {
  name: string;
  sortNo: number;
  description?: string;
  status?: 'active' | 'inactive';
}

export interface updateCategoryParam {
  id: number;
  name?: string;
  sortNo?: number;
  description?: string;
  status?: 'active' | 'inactive';
}

export interface deleteCategoryParam {
  id: number;
}