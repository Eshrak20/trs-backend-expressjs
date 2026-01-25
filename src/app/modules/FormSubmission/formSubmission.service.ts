import httpStatus from "http-status-codes";
import AppError from "../../errorHelpers/AppError";
import { IFormSubmission } from "./formSubmission.interface";
import { FormSubmissionModel } from "./formSubmission.model";

const createFormSubmission = async (payload: IFormSubmission) => {
  const result = await FormSubmissionModel.create(payload);
  return result;
};

const getAllFormSubmissions = async () => {
  const result = await FormSubmissionModel.find().sort({ createdAt: -1 });
  return result;
};

const getSingleFormSubmission = async (id: string) => {
  const result = await FormSubmissionModel.findById(id);
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Form submission not found");
  }
  return result;
};

const deleteFormSubmission = async (id: string) => {
  const isExist = await FormSubmissionModel.findById(id);
  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Form submission not found");
  }

  await FormSubmissionModel.findByIdAndDelete(id);
  return null;
};

export const FormSubmissionServices = {
  createFormSubmission,
  getAllFormSubmissions,
  getSingleFormSubmission,
  deleteFormSubmission,
};
