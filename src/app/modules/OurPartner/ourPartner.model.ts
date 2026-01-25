import { Schema, model } from "mongoose";
import { IOurPartner } from "./ourPartner.interface";

const OurPartnerSchema = new Schema<IOurPartner>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    location: { type: String, required: true, trim: true, maxlength: 200 },
    website: { type: String, required: true, trim: true },
    logo: { type: String, required: true }, // Cloudinary URL or relative path
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const OurPartnerModel = model<IOurPartner>("OurPartner", OurPartnerSchema);
