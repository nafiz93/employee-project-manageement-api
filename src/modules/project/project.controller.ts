import type { Request, Response } from "express";
import { projetService } from "./project.service";


const postProject=async(req:Request,res:Response)=>{

try {
      
         const result=await projetService.postProjectIntoDb(req.body);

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

export const projecController={
    postProject
}