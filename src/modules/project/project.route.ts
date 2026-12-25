import { Router } from "express";
import { projecController } from "./project.controller";


const route=Router();

export const projectRouter=route;

projectRouter.post("/",projecController.postProject)
