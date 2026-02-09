import BaseModel from "@/lib/baseModel";

export interface Variation extends BaseModel {
  name: string;
  price: number;
  shippingMethodId?: number;
}

export class Data extends BaseModel {
  constructor(public name: string, public variations: Variation[]) {
    super(undefined, undefined, true, undefined, undefined, undefined);
  }
}
