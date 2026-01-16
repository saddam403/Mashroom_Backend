import jwt from "jsonwebtoken";

export default function setAuthCookies(res, user) {
  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "1d" });
  const token2 = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: "1d" });

  res.cookie(process.env.COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 86400000, // 1 day
  });

  res.cookie(process.env.COOKIE_TWO, token2, {
    sameSite: "strict",
    maxAge: 86400000,
  });
}

// export default setAuthCookies;