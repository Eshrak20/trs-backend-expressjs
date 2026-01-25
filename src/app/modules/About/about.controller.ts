import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AboutServices } from "./about.service";

const createAbout = catchAsync(async (req: Request, res: Response) => {
  const result = await AboutServices.createAbout(req.body);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: "About information created successfully",
    data: result,
  });
});

const getAbout = catchAsync(async (req: Request, res: Response) => {
  const result = await AboutServices.getAbout();
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "About information retrieved successfully",
    data: result,
  });
});

const updateAbout = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await AboutServices.updateAbout(id, req.body);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "About information updated successfully",
    data: result,
  });
});

const deleteAbout = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await AboutServices.deleteAbout(id);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "About information deleted successfully",
    data: null,
  });
});

export const AboutControllers = {
  createAbout,
  getAbout,
  updateAbout,
  deleteAbout,
};
