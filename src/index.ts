import "reflect-metadata";
import "dotenv-flow/config";

import { dataSource } from "@/database/typeorm.config";
import { app } from "@/app";
import { initServices } from "@/services";

const main = async () => {
  // init database connections
  await dataSource.initialize();

  initServices(dataSource.manager);

  const port = process.env.PORT || 8080;
  app.listen(port, () => {
    console.log(`API is running on port ${port}`);
  });
};

main().catch((error) => {
  console.error("Failed to start `API", error);
  process.exit(1);
});
