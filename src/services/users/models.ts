export class Data {
  constructor(
    public id: number,
    public adminId: number,
    public pageId: number | null,
    public name: string,
    public email: string,
    public password: string,
    public nameKana?: string | null,
    public nickname?: string | null,
    public companyName?: string | null,
    public birthDate?: Date | null,
    public postCode?: string | null,
    public prefectureId?: number | null,
    public address?: string | null,
    public phone?: string | null,
    public isEnabled?: boolean,
    public createdAt?: Date,
    public updatedAt?: Date,
    public deletedAt?: Date | null
  ) {}
}
