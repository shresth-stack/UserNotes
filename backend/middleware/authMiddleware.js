const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

  const token = req.headers.authorization;

  if (!token) {
    return res.send({ message: "Please Login" });
  }

  try {

    const decoded = jwt.verify(
      token,
      process.env.SECRET_KEY
    );

    req.userId = decoded.userId;

    next();

  } catch (err) {

    res.send({ message: "Invalid Token" });

  }

};

module.exports = auth;