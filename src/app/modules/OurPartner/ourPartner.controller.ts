import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { OurPartnerServices } from "./ourPartner.service";

const createPartner = catchAsync(async (req: Request, res: Response) => {
  const result = await OurPartnerServices.createPartner(req.body);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: "Partner created successfully",
    data: result,
  });
});

const getAllPartners = catchAsync(async (req: Request, res: Response) => {
  const result = await OurPartnerServices.getAllPartners();
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Partners retrieved successfully",
    data: result,
  });
});

const getSinglePartner = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await OurPartnerServices.getSinglePartner(id);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Partner retrieved successfully",
    data: result,
  });
});

const updatePartner = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await OurPartnerServices.updatePartner(id, req.body);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Partner updated successfully",
    data: result,
  });
});

const deletePartner = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await OurPartnerServices.deletePartner(id);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Partner deleted successfully",
    data: null,
  });
});

export const OurPartnerControllers = {
  createPartner,
  getAllPartners,
  getSinglePartner,
  updatePartner,
  deletePartner,
};
