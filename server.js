import express from 'express';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = 3000;

const SECRET = "apurvayeole";

app.use(express.json());

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      error: "Missing Authorization header",
    });
  }

  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({
      error: "Invalid Authorization format",
    });
  }

  try {
    const decoded = jwt.verify(token, SECRET);

    /**
     * This is the ONLY moment trust is established.
     * After this line, decoded data is considered reliable.
     */
    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({
      error: "Invalid or expired token",
    });
  }
}


function requireRole(requiredRole) {
  return function (req, res, next) {
    /**
     * At this point:
     * - Authentication has already passed
     * - req.user is cryptographically trusted
     */

    if (!req.user || !req.user.role) {
      return res.status(403).json({
        error: "Role information missing",
      });
    }

    if (req.user.role !== requiredRole) {
      return res.status(403).json({
        error: "Insufficient permissions",
      });
    }

    next();
  };
}



app.get("/public", (req, res) => {
  res.json({ message: "Anyone can access this" });
});

app.get("/protected", requireAuth, (req, res) => {
  res.json({
    message: "You are authenticated",
    user: req.user,
  });
});

app.get("/user-dashboard", requireAuth, (req, res) => {
  res.json({
    message: "Welcome user",
    user: req.user,
  });
});

app.get(
  "/admin-dashboard",
  requireAuth,
  requireRole("admin"),
  (req, res) => {
    res.json({
      message: "Welcome admin",
      user: req.user,
    });
  }
);

const token = jwt.sign(
  {
    sub: "user_123",
    email: "user@example.com",
    role: "admin", // try changing this later
  },
  SECRET,
  { expiresIn: "1m" }
);

console.log(token);


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});