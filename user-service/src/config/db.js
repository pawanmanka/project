import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  "user_service",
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
      console.log("User Srevice MySQL Connected");
      return;
    // } catch (err) {
    //   console.log(`DB not ready, retrying... (${retries})`);
    //   console.log(err);
    //   retries--;
    //   await new Promise((resolve) => setTimeout(resolve, 3000));
    // }
  }

  console.error("User Service MySQL connection failed permanently");
  process.exit(1);
}

export default sequelize;