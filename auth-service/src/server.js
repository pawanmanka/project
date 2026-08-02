import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { connectProducer } from "./kafka/producer.js";
await connectDB();
await connectProducer();
const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Auth Service Running On http://localhost:${PORT}`
  );
});