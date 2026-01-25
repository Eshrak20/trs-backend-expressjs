import httpStatus from "http-status-codes";
import AppError from "../../errorHelpers/AppError";
import { IHomeMiniAbout } from "./HomeMiniAbout.interface";
import { HomeMiniAboutModel } from "./HomeMiniAbout.model";

const createHomeMiniAbout = async (payload: IHomeMiniAbout) => {
  const result = await HomeMiniAboutModel.create(payload);
  return result;
};

const getHomeMiniAbout = async () => {
  const result = await HomeMiniAboutModel.findOne().sort({ createdAt: -1 });
  return result;
};

const updateHomeMiniAbout = async (
  id: string,
  payload: Partial<IHomeMiniAbout>
) => {
  const isExist = await HomeMiniAboutModel.findById(id);

  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Home Mini About not found");
  }

  const updatedData = await HomeMiniAboutModel.findByIdAndUpdate(
    id,
    payload,
    {
      new: true,
      runValidators: true,
    }
  );

  return updatedData;
};

export const HomeMiniAboutServices = {
  createHomeMiniAbout,
  getHomeMiniAbout,
  updateHomeMiniAbout,
};
