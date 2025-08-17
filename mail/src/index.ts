import express from "express";
import dotenv from "dotenv";
import { startSendOtpConsumer } from "./consumer.js";

dotenv.config();

// console.log("Starting Mail Service...");
startSendOtpConsumer();

const app = express();

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
  console.log("Listening for messages on 'send-otp' queue...");
  console.log("Consumer started successfully."); 
});
