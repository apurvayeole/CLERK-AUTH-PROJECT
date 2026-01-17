import fs from "fs";
import jwt from "jsonwebtoken";

const privateKey = fs.readFileSync("./private.key");

const payload = {
  sub: "user_123",
  role: "admin",
};

const token = jwt.sign(payload, privateKey, {
  algorithm: "RS256",
  expiresIn: "1m",
});

console.log("\nRSA Signed JWT:\n", token);
