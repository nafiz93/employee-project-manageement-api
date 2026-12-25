import { Router } from "express";
import { employeeController } from "./employee.controller";


const route=Router();

export const employeeRouter=route;

employeeRouter.post("/",employeeController.employeePost)