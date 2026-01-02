import jwt from "jsonwebtoken";

/**
 * This secret represents a shared trust.
 * Anyone with this secret can SIGN tokens.
 * Anyone with this secret can VERIFY tokens.
 *
 * This is NOT how real IdPs work.
 * We are doing this only to understand JWT fundamentals.
 */
const SECRET = "super-secret-key";

/**
 * This payload represents CLAIMS.
 * Claims are NOT encrypted.
 * Anyone holding the token can READ them.
 */
const payload = {
  sub: "user_123",
  email: "user@example.com",
  role: "user",
};

/**
 * Token creation
 */
const token = jwt.sign(payload, SECRET, {
  expiresIn: "10s", // short expiry on purpose
});

console.log("\nGenerated JWT:\n", token);

/**
 * Token verification
 */
try {
  const decoded = jwt.verify(token, SECRET);
  console.log("\nVerified payload:\n", decoded);
} catch (err) {
  console.error("\nVerification failed:\n", err.message);
}
