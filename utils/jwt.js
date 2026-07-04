const jwt = require("jsonwebtoken");
const config = require("../config/env");
const createJWT = ({ payload }) => {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtLifeTime });
};

const isTokenValid = ({ token }) => {
  return jwt.verify(token, config.jwtSecret);
};

const attachCookiesToResponse = ({ res, user }) => {
  const token = createJWT({ payload: user });
  const oneDay = 1000 * 60 * 60 * 24;
  res.cookie("token", token, {
    httpOnly: true,
    expires: new Date(Date.now() + oneDay),
    secure: process.env.NODE_ENV === "production",
    signed: true,
  });
};

module.exports = {
  createJWT,
  isTokenValid,
  attachCookiesToResponse,
};
