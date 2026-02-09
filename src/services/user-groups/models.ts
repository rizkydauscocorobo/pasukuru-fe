import BaseModel from "@/lib/baseModel";

export interface Users extends BaseModel {
  groupUserId?: number;
  userId: number;
}

export class Data extends BaseModel {
  constructor(
    public name: string,
    public about: string,
    public users: Users[]
  ) {
    super(undefined, undefined, true, undefined, undefined, undefined);
  }
}
