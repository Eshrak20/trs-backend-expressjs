import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { NewsServices } from "./news.service";

const createNews = catchAsync(
  async (req: Request, res: Response) => {
    const result = await NewsServices.createNews(req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "News created successfully",
      data: result,
    });
  }
);

const getAllNews = catchAsync(
  async (req: Request, res: Response) => {
    const result = await NewsServices.getAllNews();

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "News retrieved successfully",
      data: result,
    });
  }
);

const getSingleNews = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await NewsServices.getSingleNews(id);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Single news retrieved successfully",
      data: result,
    });
  }
);

const updateNews = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await NewsServices.updateNews(id, req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "News updated successfully",
      data: result,
    });
  }
);

const deleteNews = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    await NewsServices.deleteNews(id);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "News deleted successfully",
      data: null,
    });
  }
);

export const NewsControllers = {
  createNews,
  getAllNews,
  getSingleNews,
  updateNews,
  deleteNews,
};
