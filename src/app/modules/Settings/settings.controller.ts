import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { SettingsServices } from "./settings.service";

const createSettings = catchAsync(
  async (req: Request, res: Response) => {
    const result = await SettingsServices.createSettings(req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Settings created successfully",
      data: result,
    });
  }
);

const getSettings = catchAsync(
  async (req: Request, res: Response) => {
    const result = await SettingsServices.getSettings();

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Settings retrieved successfully",
      data: result,
    });
  }
);

const updateSettings = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await SettingsServices.updateSettings(id, req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Settings updated successfully",
      data: result,
    });
  }
);

export const SettingsControllers = {
  createSettings,
  getSettings,
  updateSettings,
};
