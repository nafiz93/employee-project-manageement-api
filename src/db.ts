import { Pool } from "pg";
import config from "./config";

 const db_url =config.connection_string;


export const pool = new Pool({
    connectionString: db_url,
  });

export const init_db = async () => {
 
  

  await pool.query(`
    
    CREATE TABLE IF NOT EXISTS employee(
     emp_id SERIAL PRIMARY KEY ,
    emp_name VARCHAR(255) NOT NULL
    )
    
   
    `);

  await pool.query(`
        
      CREATE TABLE IF NOT EXISTS project( 
        project_id SERIAL PRIMARY KEY,
        project_name VARCHAR(255) UNIQUE NOT NULL,
        manager_name VARCHAR(255) NOT NULL
        )
        
        `);

  await pool.query(`
            
          CREATE TABLE IF NOT EXISTS employee_projects(

              PRIMARY KEY   (emp_id, project_id),

              emp_id INT REFERENCES employee (emp_id),

              project_id INT REFERENCES project(project_id),

              hours INT NOT NULL
  )
            
            `);

            
};
