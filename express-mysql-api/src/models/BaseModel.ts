export abstract class BaseModel {
  public id?: number;
  public created_at?: Date;
  public updated_at?: Date;

  constructor(data?: Partial<BaseModel>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}
