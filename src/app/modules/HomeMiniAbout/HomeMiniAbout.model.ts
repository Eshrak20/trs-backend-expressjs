import { Schema, model } from "mongoose";
import { IHomeMiniAbout } from "./HomeMiniAbout.interface";

const HomeMiniAboutSchema = new Schema<IHomeMiniAbout>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      maxlength: 1000,
    },
    videoCode: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const HomeMiniAboutModel = model<IHomeMiniAbout>(
  "HomeMiniAbout",
  HomeMiniAboutSchema
);
