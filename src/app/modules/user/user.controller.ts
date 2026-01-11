/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { UserServices } from "./user.service";
import { sendResponse } from "../../utils/sendResponse";
import { JwtUserPayload } from "../../interfaces/JwtUserPayload.types";

const createUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await UserServices.createUser(req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "User created successfully",
      data: result,
    });
  }
);

const updateProfile = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const payload = req.body;
    const verifiedToken = req.user as JwtUserPayload;
    const id = verifiedToken?.userId;
    const user = await UserServices.updateUser(
      id,
      payload,
    );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "User Updated Successfully",
      data: user,
    });
  }
);


const myProfile = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const verifiedToken = req.user as JwtUserPayload;
    const id = verifiedToken?.userId;
    const result = await UserServices.myProfile(id);
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Profile Retrieved Successfully",
      data: result,
    });
  }
);

export const UserControllers = {
  createUser,
  myProfile,
  updateProfile,
};
