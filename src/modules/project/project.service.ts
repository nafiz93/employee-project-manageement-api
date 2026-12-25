import { pool } from "../../db";


const postProjectIntoDb=async(payload:{project_name:string,manager_name:string})=>{

    const {project_name,manager_name}=payload

    const result=await pool.query(`
        
        INSERT INTO project(project_name,manager_name) VALUES($1,$2) RETURNING *
        
        `, [project_name,manager_name]);

        return result.rows[0]
}

export const projetService={
    postProjectIntoDb
}