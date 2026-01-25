import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { FormSubmissionServices } from "./formSubmission.service";

const createFormSubmission = catchAsync(
  async (req: Request, res: Response) => {
    const result = await FormSubmissionServices.createFormSubmission(req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Form submitted successfully",
      data: result,
    });
  }
);

const getAllFormSubmissions = catchAsync(
  async (req: Request, res: Response) => {
    const result = await FormSubmissionServices.getAllFormSubmissions();

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Form submissions retrieved successfully",
      data: result,
    });
  }
);

const getSingleFormSubmission = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await FormSubmissionServices.getSingleFormSubmission(id);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Form submission retrieved successfully",
      data: result,
    });
  }
);

const deleteFormSubmission = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    await FormSubmissionServices.deleteFormSubmission(id);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Form submission deleted successfully",
      data: null,
    });
  }
);

export const FormSubmissionControllers = {
  createFormSubmission,
  getAllFormSubmissions,
  getSingleFormSubmission,
  deleteFormSubmission,
};
