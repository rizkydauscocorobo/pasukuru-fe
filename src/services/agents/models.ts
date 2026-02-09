import BaseModel from "@/lib/baseModel";

export class Data extends BaseModel {
  constructor(
    public uid: string,
    public depthNumber: number,
    public name: string,
    public dateOfBirth: Date,
    public email: string,
    public password: string,
    public managerName: string,
    public bankName: string,
    public bankBranchName: string,
    public bankType: string,
    public bankNumber: string,
    public bankUserName: string,
    public bonusSettingEnabled: number,
    public statusTypeId: number,
    public memberId?: number,
    public parentAgentId?: number,
    public address?: string,
    public tel?: string | undefined,
    public gtag?: string,
    public memo?: string,
    public avatarImageFileId?: number,
    public avatarImageFile?: File
  ) {
    super(undefined, undefined, true, undefined, undefined, undefined);
  }
}
