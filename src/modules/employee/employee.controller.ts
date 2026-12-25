import type { Request, Response } from "express";
import { employeeService } from "./employee.service";

const employeePost=async(req:Request,res:Response)=>{

  
try {
      const {emp_name}=req.body;

    console.log(emp_name)

         const result=await employeeService.postEmployeeInDb(req.body);

         res.status(200).json({
            success:true,
            message:"employee added",
            data:result
         })

} catch (error:any) {

    //console.log(error)
    
    res.status(500).json({
        success:false,
        message:"internal server error",

    })
}
}


export const employeeController={
    employeePost
}