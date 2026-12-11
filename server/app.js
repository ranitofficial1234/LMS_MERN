require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser"); 
const cors = require("cors");
const dbCon = require("./config/db");


const app = express();
const port = process.env.PORT || 5000;
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser()); 
app.use(express.json());
dbCon();


const router = require("../server/modules/MainRoute");
const { errorHandler } = require("./modules/auth/middlewares/errorMiddleware");

app.use(router);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`LMS Backend is running on port ${port}`);
});
