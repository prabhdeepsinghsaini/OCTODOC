import {User } from "../models/userSchema.js"
import { catchAsyncErrors } from "./catchAsyncErrors.js";
import ErrorHandler from "./errorMiddleware.js";
import jwt from 'jsonwebtoken';

export const isAdminAuthenticatedUser = catchAsyncErrors(async (req, res, next) =>
     {
        const token = req.cookies.adminToken ;
        if(!token){
            return next(new ErrorHandler("admin not authenticated", 401));
        }

        const decoded = jwt.verify(token , process.env.JWT_SECRET_KEY);
        req.user = await User.findById(decoded.id);
        if(req.user.role !== "Admin"){
            return next(new ErrorHandler(`${req.user.role} admin not authenticated`, 403));
        }
        next();

});

export const isPatientAuthenticatedUser = catchAsyncErrors(async (req, res, next) =>
     {
        const token = req.cookies.patientToken ;
        if(!token){
            return next(new ErrorHandler(" Patient  not authenticated", 401));
        }

        const decoded = jwt.verify(token , process.env.JWT_SECRET_KEY);
        req.user = await User.findById(decoded.id);
        if(req.user.role !== "Patient"){
            return next(new ErrorHandler(`${req.user.role} Patient not authenticated`, 403));
        }
        next();

});

export const isUserAuthenticatedUser = catchAsyncErrors(async (req, res, next) =>
     {
        const token = req.cookies.patientToken ;
        if(!token){
            return next(new ErrorHandler(" User  not authenticated", 401));
        }

        const decoded = jwt.verify(token , process.env.JWT_SECRET_KEY);
        req.user = await User.findById(decoded.id);
        if(req.user.role !== "Patient" && req.user.role !== "Doctor"){
            return next(new ErrorHandler(`${req.user.role} User not authenticated`, 403));
        }
        next();

});

export const isAuthenticatedUser = catchAsyncErrors(async (req, res, next) => {
    const token = req.cookies.adminToken || req.cookies.patientToken;
    if (!token) {
        return next(new ErrorHandler("User not authenticated", 401));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decoded.id);
    next();
});
