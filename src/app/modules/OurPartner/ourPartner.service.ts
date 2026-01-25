import httpStatus from "http-status-codes";
import AppError from "../../errorHelpers/AppError";
import { IOurPartner } from "./ourPartner.interface";
import { OurPartnerModel } from "./ourPartner.model";

const createPartner = async (payload: IOurPartner) => {
  return await OurPartnerModel.create(payload);
};

const getAllPartners = async () => {
  return await OurPartnerModel.find().sort({ createdAt: -1 });
};

const getSinglePartner = async (id: string) => {
  const partner = await OurPartnerModel.findById(id);
  if (!partner) throw new AppError(httpStatus.NOT_FOUND, "Partner not found");
  return partner;
};

const updatePartner = async (id: string, payload: Partial<IOurPartner>) => {
  const exists = await OurPartnerModel.findById(id);
  if (!exists) throw new AppError(httpStatus.NOT_FOUND, "Partner not found");

  return await OurPartnerModel.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
};

const deletePartner = async (id: string) => {
  const exists = await OurPartnerModel.findById(id);
  if (!exists) throw new AppError(httpStatus.NOT_FOUND, "Partner not found");

  await OurPartnerModel.findByIdAndDelete(id);
  return null;
};

export const OurPartnerServices = {
  createPartner,
  getAllPartners,
  getSinglePartner,
  updatePartner,
  deletePartner,
};
