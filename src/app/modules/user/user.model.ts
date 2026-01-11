 import { Schema, model } from "mongoose";
import {  IUser } from "./user.interface";



const UserSchema = new Schema<IUser>(
  {
    // 🔹 Required fields
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    secret: { type: String, required: true, unique: true },
    password: { type: String, required: true },

  },
  {
    timestamps: true,
    versionKey: false,
  }
);


export const UserModel = model<IUser>("User", UserSchema);
