import { Types } from "mongoose";

export interface ISettings {
  _id?: Types.ObjectId;

  siteName: string;
  siteTagline?: string;

  logo?: string;
  logoDark?: string;
  favicon?: string;

  primaryPhone?: string;
  secondaryPhone?: string;

  seoTitle?: string;
  seoDescription?: string;

  createdAt?: Date;
  updatedAt?: Date;
}
