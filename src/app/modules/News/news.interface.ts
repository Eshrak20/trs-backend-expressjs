import { Types } from "mongoose";

export interface INews {
  _id?: Types.ObjectId;
  title: string;
  description: string;
  image: string;
  category: string;

  createdAt?: Date;
  updatedAt?: Date;
}
 