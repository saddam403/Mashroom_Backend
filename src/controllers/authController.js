import jwt from "jsonwebtoken";

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;


  if (
    email !== process.env.ADMIN_USERNAME ||
    password !== process.env.ADMIN_PASSWORD
  ) {
    return res.status(401).json({ message: "Invalid credentials" });
  }


  const token = jwt.sign(
    { email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: true,        // must be true on Render
    sameSite: "none",    // must be none for Vercel ↔ Render
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  // res.cookie("token", token, {
  //   httpOnly: true,
  //   secure: process.env.NODE_ENV === "production",
  //   sameSite: "strict",
  //   maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  // });

  res.json({user: email},{ message: "Login successful" });
};


export const getMe = async (req, res) => {
  // Since admin is fixed, no DB lookup



  res.json({
    user: req.admin.email,
  });
};


// export async function getLogin(req, res) {
//   try {
//     const token = req.cookies[process.env.COOKIE_NAME];

//     // ✅ If no token → return user: null (200 OK)
//     if (!token) {
//       return res.status(200).json({ user: null });
//     }

//     // Validate token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const userId = decoded.id;

//     const userProfile = await User.findById(userId).select("-password");

//     // If user not found → still return user: null
//     if (!userProfile) {
//       return res.status(200).json({ user: null });
//     }

//     // Success → send user
//     return res.status(200).json({
//       user: {
//         userId: userProfile._id,
//         email: userProfile.email,
//         username: userProfile.name,
//       },
//     });

//   } catch (error) {
//     // ❌ On invalid/expired token → return user: null (no 401)
//     return res.status(200).json({ user: null });
//   }
// }


export const logoutAdmin = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });

  res.status(200).json({ message: "Logout successful" });
};
