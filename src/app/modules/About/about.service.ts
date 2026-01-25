import httpStatus from "http-status-codes";
import AppError from "../../errorHelpers/AppError";
import { IAbout } from "./about.interface";
import { AboutModel } from "./about.model";

const createAbout = async (payload: IAbout) => {
  return await AboutModel.create(payload);
};

const getAbout = async () => {
  const about = await AboutModel.findOne().sort({ createdAt: -1 });
  if (!about) throw new AppError(httpStatus.NOT_FOUND, "About information not found");
  return about;
};

const updateAbout = async (id: string, payload: Partial<IAbout>) => {
  const exists = await AboutModel.findById(id);
  if (!exists) throw new AppError(httpStatus.NOT_FOUND, "About information not found");

  return await AboutModel.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
};

const deleteAbout = async (id: string) => {
  const exists = await AboutModel.findById(id);
  if (!exists) throw new AppError(httpStatus.NOT_FOUND, "About information not found");

  await AboutModel.findByIdAndDelete(id);
  return null;
};

export const AboutServices = {
  createAbout,
  getAbout,
  updateAbout,
  deleteAbout,
};
