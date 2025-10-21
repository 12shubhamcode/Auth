//load env first
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/mongoDb");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

//app using express
const app = express();

const port = process.env.PORT || 4001;

//connect db
connectDB();

//add origin for cors
const allowOrigins = ["http://localhost:5173"];

//middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowOrigins, credentials: true }));

app.get("/", (req, res) => {
  res.send("hello");
});

//api routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

app.listen(port, () => {
  console.log(`port is runnig at http://localhost:${port}`);
});
