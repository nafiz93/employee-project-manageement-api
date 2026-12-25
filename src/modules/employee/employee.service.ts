import { pool } from "../../db";

const postEmployeeInDb=async(payload:{ emp_name: string })=>{

    const {emp_name}=payload;

   // console.log(emp_name)

    const result=await pool.query(`
        
        INSERT INTO employee (emp_name) VALUES ($1) RETURNING *
        
        
        `,[emp_name]);

        return result.rows[0];

};

export const employeeService={
    postEmployeeInDb
}