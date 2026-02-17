import { NextFunction, Request, RequestHandler, Response } from "express";
const catchAsync = (fn: RequestHandler) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next);
    } catch (err) {
      res.status(404).json({
        success: false,
        message: "Error while creating speciality",
        error: err,
      });
    }
  };
};

export default catchAsync;
