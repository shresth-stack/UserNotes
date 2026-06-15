const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connection = require("./connection");

const userRoutes = require("./routes/userRoutes");
const noteRoutes = require("./routes/noteRoutes");

dotenv.config();

const app = express();   
app.use(express.json());
app.use(cors());

app.use("/users", userRoutes);
app.use("/notes", noteRoutes);

app.listen(3000, async () => {

  try {

    await connection;

    console.log("MongoDB Connected");
    console.log("Server Running");

  } catch (err) {

    console.log(err);

  }

});