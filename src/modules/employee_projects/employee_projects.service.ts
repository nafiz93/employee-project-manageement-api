import { pool } from '../../db';


const empProjectPostIntoDb=async(payload:{emp_id:number,project_id:number,hours:number})=>{

             const {emp_id,project_id,hours}=payload;

                const result=await pool.query(`
                    
                    INSERT INTO employee_projects(emp_id,project_id,hours) VALUES($1,$2,$3) RETURNING *
                    
                    `,[emp_id,project_id,hours]);

                    return result.rows[0]
}

export const empProjectService={

    empProjectPostIntoDb
}