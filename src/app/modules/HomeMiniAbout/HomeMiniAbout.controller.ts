/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { HomeMiniAboutServices } from "./HomeMiniAbout.service";

const createHomeMiniAbout = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await HomeMiniAboutServices.createHomeMiniAbout(req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Home Mini About created successfully",
      data: result,
    });
  }
);

const getHomeMiniAbout = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await HomeMiniAboutServices.getHomeMiniAbout();

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Home Mini About retrieved successfully",
      data: result,
    });
  }
);

const updateHomeMiniAbout = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const result = await HomeMiniAboutServices.updateHomeMiniAbout(
      id,
      req.body
    );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Home Mini About updated successfully",
      data: result,
    });
  }
);

export const HomeMiniAboutControllers = {
  createHomeMiniAbout,
  getHomeMiniAbout,
  updateHomeMiniAbout,
};
