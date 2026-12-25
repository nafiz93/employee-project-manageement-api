import { Pool } from "pg";

 const db_url =
    "postgresql://neondb_owner:npg_iNJ0VwtDAp9c@ep-twilight-pond-bnh92uwd-pooler.c-10.us-east-2.aws.neon.tech/neondb?sslmode=false&channel_binding=require";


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
