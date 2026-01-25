import { Types } from "mongoose";

export interface IFormSubmission {
  _id?: Types.ObjectId;

  fullName: string;
  email: string;
  phone: string;
  company?: string;

  origin: string;
  destination: string;

  cargoType: string;
  shippingMode: "Air" | "Sea" | "Road" | "Rail";

  weight: number;

  createdAt?: Date;
  updatedAt?: Date;
}
