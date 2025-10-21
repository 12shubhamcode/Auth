const mongoose = require("mongoose");

const connetDb = async () => {
  mongoose.connection.on("connected", () => {
    console.log("mongo db connected");
  });
  await mongoose.connect(process.env.MONGO_URI);
};

module.exports = connetDb;
