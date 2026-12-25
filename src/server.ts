
import express, { type Application, type Request, type Response } from "express"
import { init_db } from "./db";
import { employeeRouter } from "./modules/employee/employee.route";
import { projectRouter } from "./modules/project/project.route";
import { empProjectRouter } from "./modules/employee_projects/employee_projects.route";
import config from "./config";

const app:Application=express();
const port=config.port;

app.use(express.json())

app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`server is running on port ${port}`)
})

init_db();

app.use("/app/v1/employee",employeeRouter);

app.use("/app/v1/project",projectRouter);

app.use("/app/v1/emp_projects",empProjectRouter)