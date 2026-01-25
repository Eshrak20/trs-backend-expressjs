import { Types } from "mongoose";

export interface IHomeMiniAbout {
  _id?: Types.ObjectId;
  title: string;
  description: string;
  videoCode: string;

  createdAt?: Date;
  updatedAt?: Date;
}
