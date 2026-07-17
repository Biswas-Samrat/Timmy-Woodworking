import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const tokenFor = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });

  if (!admin || !(await admin.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    token: tokenFor(admin._id),
    admin: { id: admin._id, name: admin.name, email: admin.email },
  });
});

export const profile = asyncHandler(async (req, res) => res.json(req.admin));

export const updateCredentials = asyncHandler(async (req, res) => {
  const { email, currentPassword, password, confirmPassword } = req.body;
  const admin = await Admin.findById(req.admin._id);

  if (!admin || !(await admin.matchPassword(currentPassword))) {
    res.status(401);
    throw new Error("Current password is incorrect");
  }

  if (email) admin.email = email;

  if (password || confirmPassword) {
    if (password !== confirmPassword) {
      res.status(400);
      throw new Error("Password confirmation does not match");
    }
    admin.password = password;
  }

  await admin.save();

  res.json({
    admin: { id: admin._id, name: admin.name, email: admin.email },
    message: "Admin credentials updated",
  });
});
