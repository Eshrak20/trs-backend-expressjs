import { Schema, model } from "mongoose";
import { IOurLocation } from "./ourLocation.interface";

const OurLocationSchema = new Schema<IOurLocation>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    officeCategory: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      maxlength: 300,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    googleMapEmbedded: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const OurLocationModel = model<IOurLocation>(
  "OurLocation",
  OurLocationSchema
);
