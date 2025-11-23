import swaggerUi from "swagger-ui-express";
import fs from "fs";
import path from "path";

const swaggerFilePath = path.join(process.cwd(), "swagger.json");
const swaggerDocument = JSON.parse(fs.readFileSync(swaggerFilePath, "utf-8"));

export const setupSwagger = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};
