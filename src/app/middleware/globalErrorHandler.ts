import { Request, Response, NextFunction } from "express";
import { envVars } from "../config/env";
import status from "http-status";
import z from "zod";
import { TError, TErrorResponse } from "../interface/error.interface";
import { handleZodError } from "../errorHelpers/handleZodError";


export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if(envVars.NODE_ENV === "development") console.log("Global Error Handler : ",err);


    let errorSource : TError[] = []
    let statusCode : number = status.INTERNAL_SERVER_ERROR
    let message : string = "Internal Server Error";

    if(err instanceof z.ZodError){
      let simplifiedError = handleZodError(err);
      statusCode = simplifiedError.statusCode as number
      message = simplifiedError.message
      errorSource = [...simplifiedError.errorSource]
    }
      
  const errorResponse : TErrorResponse = {
    success: false,
    message: message,
    errorSource,
    error: envVars.NODE_ENV === "development" ? err : undefined,
  };

  res.status(statusCode).json(errorResponse);
};
