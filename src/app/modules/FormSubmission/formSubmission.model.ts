import { Schema, model } from "mongoose";
import { IFormSubmission } from "./formSubmission.interface";

const FormSubmissionSchema = new Schema<IFormSubmission>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    company: {
      type: String,
      trim: true,
    },
    origin: {
      type: String,
      required: true,
      trim: true,
    },
    destination: {
      type: String,
      required: true,
      trim: true,
    },
    cargoType: {
      type: String,
      required: true,
    },
    shippingMode: {
      type: String,
      enum: ["Air", "Sea", "Road", "Rail"],
      required: true,
    },
    weight: {
      type: Number,
      required: true,
      min: 0.1,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const FormSubmissionModel = model<IFormSubmission>(
  "FormSubmission",
  FormSubmissionSchema
);
