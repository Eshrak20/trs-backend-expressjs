import { Schema, model } from "mongoose";
import { ISettings } from "./settings.interface";

const SettingsSchema = new Schema<ISettings>(
  {
    siteName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    siteTagline: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    logo: {
      type: String,
    },
    logoDark: {
      type: String,
    },
    favicon: {
      type: String,
    },
    primaryPhone: {
      type: String,
    },
    secondaryPhone: {
      type: String,
    },
    seoTitle: {
      type: String,
      maxlength: 150,
    },
    seoDescription: {
      type: String,
      maxlength: 300,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const SettingsModel = model<ISettings>("Settings", SettingsSchema);
