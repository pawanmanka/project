import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";

import {connectDB} from "./config/db.js";
import { startConsumer } from "./kafka/consumer.js";

connectDB();
await startConsumer();

const PORT =
  process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(
    `User Service Running On http://localhost:${PORT}`
  );
});