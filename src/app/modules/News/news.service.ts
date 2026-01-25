import httpStatus from "http-status-codes";
import AppError from "../../errorHelpers/AppError";
import { INews } from "./news.interface";
import { NewsModel } from "./news.model";

const createNews = async (payload: INews) => {
  const result = await NewsModel.create(payload);
  return result;
};

const getAllNews = async () => {
  const result = await NewsModel.find().sort({ createdAt: -1 });
  return result;
};

const getSingleNews = async (id: string) => {
  const result = await NewsModel.findById(id);
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "News not found");
  }
  return result;
};

const updateNews = async (id: string, payload: Partial<INews>) => {
  const isExist = await NewsModel.findById(id);

  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, "News not found");
  }

  const updatedNews = await NewsModel.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  return updatedNews;
};

const deleteNews = async (id: string) => {
  const isExist = await NewsModel.findById(id);

  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, "News not found");
  }

  await NewsModel.findByIdAndDelete(id);
  return null;
};

export const NewsServices = {
  createNews,
  getAllNews,
  getSingleNews,
  updateNews,
  deleteNews,
};
