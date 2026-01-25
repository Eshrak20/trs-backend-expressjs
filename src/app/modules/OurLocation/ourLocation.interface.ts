import { Types } from "mongoose";

export interface IOurLocation {
  _id?: Types.ObjectId;

  name: string;
  officeCategory: string; // Head Office | Branch Office | Warehouse etc.
  address: string;
  phoneNumber: string;
  googleMapEmbedded: string;

  createdAt?: Date;
  updatedAt?: Date;
}
