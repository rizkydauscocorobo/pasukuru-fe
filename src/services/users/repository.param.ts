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
  name: string;
  email: string;
  password: string;
}

export interface updateParam {
  id: number;
  name?: string;
  nameKana?: string | null;
  nickname?: string | null;
  companyName?: string | null;
  birthDate?: Date | null;
  postCode?: string | null;
  prefectureId?: number | null;
  address?: string | null;
  phone?: string | null;
  email?: string;
  password?: string;
}

export interface deleteParam {
  id: number;
}
