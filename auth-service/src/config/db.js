import { Sequelize } from "sequelize";

// console.log(process.env.DB_NAME);
// const sequelize = new Sequelize(
//   process.env.DB_NAME,
//   process.env.DB_USER,
//   process.env.DB_PASSWORD,
//   {
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT || 3306,
//     dialect: "mysql",
//     logging: false,
//   }
// );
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
// console.log(
//   process.env.DB_NAME,
//   process.env.DB_USER,
//   process.env.DB_PASSWORD,
//   {
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT || 3306,
//     dialect: "mysql",
//     logging: false,
//   });

const connectDB = async () => {
  // try {
  //   await sequelize.authenticate();
  //   console.log("MySQL Connected");
  // } catch (error) {
  //   console.error("Unable to connect to MySQL:", error);
  //   process.exit(1);
  // }

  let retries = 10;

  while (retries) {
    try {
      await sequelize.authenticate();
      console.log("MySQL Connected");
      return;
    } catch (err) {
      console.log(`DB not ready, retrying... (${retries})`);
      retries--;

      await new Promise(res => setTimeout(res, 3000));
    }
  }

  console.error("MySQL connection failed permanently");
  process.exit(1);
};

export { sequelize };
export default connectDB;