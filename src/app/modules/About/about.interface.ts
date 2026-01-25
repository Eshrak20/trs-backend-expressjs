import { Types } from "mongoose";

export interface IAbout {
  _id?: Types.ObjectId;

  whoWeAre: string;
  ourVision: string;
  ourMission: string;
  bannerImage: string; // URL or Cloudinary path

  createdAt?: Date;
  updatedAt?: Date;
}
