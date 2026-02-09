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
  uid?: string;
  depthNumber?: number;
  name: string;
  dateOfBirth?: string;
  email: string;
  password: string;
  managerName: string;
  bankName: string;
  bankBranchName: string;
  bankType: string;
  bankNumber: string;
  bankUserName: string;
  bonusSettingEnabled: number;
  statusTypeId: number;
  memberId?: number;
  parentAgentId?: number;
  address?: string;
  tel?: string | undefined;
  gtag?: string | null;
  memo?: string | null;
  avatarImageFileId?: number | null;
  avatarImageFile?: File | null;
}

export interface updateParam {
  id: number;
  uid?: string;
  depthNumber?: number;
  name: string;
  dateOfBirth?: string;
  email: string;
  password: string;
  managerName: string;
  bankName: string;
  bankBranchName: string;
  bankType: string;
  bankNumber: string;
  bankUserName: string;
  bonusSettingEnabled: number;
  statusTypeId: number;
  memberId?: number;
  parentAgentId?: number;
  address?: string;
  tel?: string | undefined;
  gtag?: string | null;
  memo?: string | null;
  avatarImageFileId?: number | null;
  avatarImageFile?: File | null;
}

export interface deleteParam {
  id: number;
}
