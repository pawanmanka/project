import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  "auth_service",
  "root",
  "123456",
  {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    dialect: "mysql",
    logging: false,
  }
);

export async function connectDB() {
  let retries = 10;

  while (retries) {
    // try {
      await sequelize.authenticate();
      console.log("Auth Service MySQL Connected");
      return;
    // } catch (err) {
    //   console.log(`DB not ready, retrying... (${retries})`);
    //   retries--;
    //   await new Promise((resolve) => setTimeout(resolve, 3000));
    // }
  }

  console.error("Auth Service MySQL connection failed permanently");
  process.exit(1);
}

export default sequelize;