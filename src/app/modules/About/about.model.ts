import { Schema, model } from "mongoose";
import { IAbout } from "./about.interface";

const AboutSchema = new Schema<IAbout>(
  {
    whoWeAre: { type: String, required: true, trim: true },
    ourVision: { type: String, required: true, trim: true },
    ourMission: { type: String, required: true, trim: true },
    bannerImage: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const AboutModel = model<IAbout>("About", AboutSchema);
