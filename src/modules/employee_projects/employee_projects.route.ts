import { Router } from "express";
import { empProjectController } from "./employee_projects.controller";


const route=Router();

export const empProjectRouter=route;

empProjectRouter.post("/",empProjectController.empProjectPost)