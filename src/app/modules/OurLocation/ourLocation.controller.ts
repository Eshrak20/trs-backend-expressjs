import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { OurLocationServices } from "./ourLocation.service";

const createLocation = catchAsync(
  async (req: Request, res: Response) => {
    const result = await OurLocationServices.createLocation(req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Location created successfully",
      data: result,
    });
  }
);

const getAllLocations = catchAsync(
  async (req: Request, res: Response) => {
    const result = await OurLocationServices.getAllLocations();

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Locations retrieved successfully",
      data: result,
    });
  }
);

const getSingleLocation = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await OurLocationServices.getSingleLocation(id);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Location retrieved successfully",
      data: result,
    });
  }
);

const updateLocation = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await OurLocationServices.updateLocation(id, req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Location updated successfully",
      data: result,
    });
  }
);

const deleteLocation = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    await OurLocationServices.deleteLocation(id);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Location deleted successfully",
      data: null,
    });
  }
);

export const OurLocationControllers = {
  createLocation,
  getAllLocations,
  getSingleLocation,
  updateLocation,
  deleteLocation,
};
