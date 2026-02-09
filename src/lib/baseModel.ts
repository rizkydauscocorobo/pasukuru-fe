export default class BaseModel {
  constructor(
    public id?: number,
    public adminId?: number,
    public isEnabled?: boolean,
    public createdAt?: Date,
    public updatedAt?: Date,
    public deletedAt?: Date
  ) {}
}
