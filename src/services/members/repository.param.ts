export interface getListParam {
  page?: number;
  limit?: number;
  searchFieldName?: string; // comma-separated field names
  searchQuery?: string; // comma-separated search terms
  orderByField?: string;
  orderByDirection?: "ASC" | "DESC";
}

export interface getDetailParam {
  id: number;
}

export interface createParam {
  statusTypeId: number;
  email: string;
  password: string;
}

export interface updateParam {
  id: number;
  statusTypeId?: number;
  email?: string;
  avatarImageFileId?: number | null;
}

export interface deleteParam {
  id: number;
}
