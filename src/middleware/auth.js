import jwt from "jsonwebtoken";

export default async function auth (req, res, next) {
   try {
    const token = req.cookies[process.env.COOKIE_NAME];
    if (!token) return res.status(200).json({ user: null });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded; // { username }
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
// export default async function authMiddleware(req, res, next) {
//   try {
//     const token = req.cookies[process.env.COOKIE_NAME];
//     if (!token) return res.status(200).json({ user: null });

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // ❗ THIS WAS YOUR MAIN BUG
//     const user = await User.findById(decoded.id);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     req.user = user; // now it's a REAL mongoose document

//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Invalid token" });
//   }
// }