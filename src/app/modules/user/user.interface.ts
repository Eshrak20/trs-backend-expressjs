import { Types } from "mongoose";

export interface IAuthProvider {
  provider: "google" | "credentials";
  providerId: string;
}




export interface IUser {
  _id?: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  secret: string;

  auths?: IAuthProvider[];

  createdAt?: Date;
  updatedAt?: Date;
}
