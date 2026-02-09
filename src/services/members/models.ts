import BaseModel from "@/lib/baseModel";

export class Data extends BaseModel {
  constructor(
    public statusTypeId: number, //ACTIVE = 1, INACTIVE = 2, INVITED = 3,
    public email: string,
    public password: string,
    public avatarImageFileId?: number | null,
    public isMailNotifyEnabled?: boolean,
    public memo?: string | null,
    public avatarImageFile?: File | null
  ) {
    super(undefined, undefined, true, undefined, undefined, undefined);
  }
}
