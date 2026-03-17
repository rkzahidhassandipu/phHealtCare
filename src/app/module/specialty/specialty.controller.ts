import { NextFunction, Request, RequestHandler, Response } from "express";
import { specialtyService } from "./specialty.service";
import { error } from "node:console";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";

const createSpecialty = catchAsync(async (req: Request, res: Response) => {
  const payload = {
    ...req.body,
    icon: req.file?.path
  };
  const result = await specialtyService.createSpecialty(payload);
  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Specialty created successfully",
    data: result,
  });
});

const getAllSpecialties = catchAsync(async (req: Request, res: Response) => {
  const result = await specialtyService.getAllSpecialties();
  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Specialty fetched successfully",
    data: result,
  });
});

const deleteSpecialty = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await specialtyService.deleteSpecialty(id as string);

  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Specialty deletd successfully",
    data: result,
  });
});

// it is  put function

export const specialtyController = {
  createSpecialty,
  getAllSpecialties,
  deleteSpecialty,
};
