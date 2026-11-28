import express, { Application } from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger";
import { logger } from "./middleware/logger";
import authRouter from "./routes/auth.routes";
import treasureRouter from "./routes/treasure.routes";
import cookieParser from "cookie-parser"

const app: Application = express();

// TODO: register express.json()
// TODO: register logger middleware
// TODO: GET /health  -> 200 { status: "ok" }
// TODO: mount authRouter on "/auth"
// TODO: mount treasureRouter on "/treasures"
// TODO: mount swagger UI on "/api-docs"

app.use(express.json())
app.use(cookieParser())
app.use("/",treasureRouter)
app.use("/",authRouter)
app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec))

app.listen(process.env.PORT,()=>{console.log(`the server is alright`)})
export default app;
