import { Users } from "./models";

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
  about?: string;
  users: Users[];
}

export interface updateParam {
  id: number;
  name?: string;
  about?: string;
  users?: Users[];
  deletedUserIds?: number[];
}

export interface deleteParam {
  id: number;
}
