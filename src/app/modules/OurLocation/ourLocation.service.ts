import httpStatus from "http-status-codes";
import AppError from "../../errorHelpers/AppError";
import { IOurLocation } from "./ourLocation.interface";
import { OurLocationModel } from "./ourLocation.model";

const createLocation = async (payload: IOurLocation) => {
  const result = await OurLocationModel.create(payload);
  return result;
};

const getAllLocations = async () => {
  const result = await OurLocationModel.find().sort({ createdAt: -1 });
  return result;
};

const getSingleLocation = async (id: string) => {
  const result = await OurLocationModel.findById(id);
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Location not found");
  }
  return result;
};

const updateLocation = async (
  id: string,
  payload: Partial<IOurLocation>
) => {
  const isExist = await OurLocationModel.findById(id);

  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Location not found");
  }

  const updatedLocation = await OurLocationModel.findByIdAndUpdate(
    id,
    payload,
    {
      new: true,
      runValidators: true,
    }
  );

  return updatedLocation;
};

const deleteLocation = async (id: string) => {
  const isExist = await OurLocationModel.findById(id);

  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Location not found");
  }

  await OurLocationModel.findByIdAndDelete(id);
  return null;
};

export const OurLocationServices = {
  createLocation,
  getAllLocations,
  getSingleLocation,
  updateLocation,
  deleteLocation,
};
