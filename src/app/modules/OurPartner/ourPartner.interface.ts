import { Types } from "mongoose";

export interface IOurPartner {
  _id?: Types.ObjectId;

  name: string;
  location: string;
  website: string;
  logo: string; // can store URL or Cloudinary path

  createdAt?: Date;
  updatedAt?: Date;
}
