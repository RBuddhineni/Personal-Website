import "dotenv/config";
import express from "express";
import sendEmail from "./api/send-email.js";

const app = express();
app.use(express.json());

app.post("/api/send-email", sendEmail);

const PORT = process.env.API_PORT || 3001;
app.listen(PORT, () => {
  console.log(`API dev server running at http://localhost:${PORT}`);
});
