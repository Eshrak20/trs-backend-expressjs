import httpStatus from "http-status-codes";
import AppError from "../../errorHelpers/AppError";
import { ISettings } from "./settings.interface";
import { SettingsModel } from "./settings.model";

const createSettings = async (payload: ISettings) => {
  const isExist = await SettingsModel.findOne();

  if (isExist) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Settings already exist. Please update instead."
    );
  }

  const result = await SettingsModel.create(payload);
  return result;
};

const getSettings = async () => {
  const result = await SettingsModel.findOne();
  return result;
};

const updateSettings = async (
  id: string,
  payload: Partial<ISettings>
) => {
  const isExist = await SettingsModel.findById(id);

  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Settings not found");
  }

  const updatedSettings = await SettingsModel.findByIdAndUpdate(
    id,
    payload,
    {
      new: true,
      runValidators: true,
    }
  );

  return updatedSettings;
};

export const SettingsServices = {
  createSettings,
  getSettings,
  updateSettings,
};
