

import jwt from "jsonwebtoken";

export default function authMiddleware(req, res, next) {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);


    req.admin = { email: decoded.email };

    next();
  } catch (err) {
    console.error(err.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
