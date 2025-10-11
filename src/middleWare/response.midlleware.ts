import { RequestHandler } from "express";
import { ErrorStatusCode } from "../utils/utils.type";

export type typeApiErrorResponse = {
   statusCode:ErrorStatusCode;
    message: string
}

export type ApiSuccessResponse = {
    success: true ; 
    data:object
}

export type ApiErrorResponse = {
    success: false ; 
    error: typeApiErrorResponse
}

export type UnifiedApiResponse = | ApiSuccessResponse | ApiErrorResponse;
   
const formatUnifiedResponse = (res :UnifiedApiResponse)  => res;
export const responseEnhancer: RequestHandler = (req,res,next) => {
    res.create = (data) => res.status(201).json(formatUnifiedResponse({success:true,data}));
    res.ok = (data) => res.status(200).json(formatUnifiedResponse ({success:true,data}));
    res.error = (err) => res.status(err.statusCode).json(formatUnifiedResponse({success:false,error:err}));
    next();
}