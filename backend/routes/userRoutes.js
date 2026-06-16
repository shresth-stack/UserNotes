const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const UserModel = require("../models/UserModel");

const userRouter = express.Router();

userRouter.post("/register", async (req, res) => {

  try {

    const { name, email, password } = req.body;

    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.send({
        message: "User already exists"
      });
    }

    const hash = await bcrypt.hash(password, 5);

    const user = new UserModel({
      name,
      email,
      password: hash
    });

    await user.save();

    res.send({
      message: "Registration Successful"
    });

  } catch (err) {

    res.send(err);

  }

});

userRouter.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.send({
        message: "User Not Found"
      });
    }

    const result = await bcrypt.compare(
      password,
      user.password
    );

    if (result) {

      const token = jwt.sign(
        { userId: user._id },
        process.env.SECRET_KEY
      );

     res.send({
  message: "Login Successful",
  token,
  name: user.name,
  email: user.email
});

    } else {

      res.send({
        message: "Wrong Password"
      });

    }

  } catch (err) {

    res.send(err);

  }

});

module.exports = userRouter;