import type { Request, Response } from "express";
import { empProjectService } from "./employee_projects.service";

const empProjectPost = async (req: Request, res: Response) => {
  try {
    const result = await empProjectService.empProjectPostIntoDb(req.body);

    res.status(200).json({
      success: true,
      message: "employee added",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

export const empProjectController = {
  empProjectPost,
};
