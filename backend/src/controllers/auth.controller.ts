import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import { UserService } from "../services/user.service.js";
import bcrypt from "bcryptjs";

export const signup = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ error: "Name, email, and password are required." });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({ error: "Password must be at least 6 characters long." });
      return;
    }

    const safeUser = await UserService.createUser(name, email, password);
    const token = UserService.generateToken(safeUser.id);

    // Set HttpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(210).json({
      message: "Account created successfully",
      user: safeUser,
      token, // Fallback for clients where iframe blocks third-party cookies
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to register account." });
  }
};

export const login = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: "Email and password are required." });
      return;
    }

    const user = await UserService.findByEmail(email);
    if (!user) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }

    const token = UserService.generateToken(user.id);
    const { passwordHash: _, ...safeUser } = user;

    // Set HttpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(200).json({
      message: "Login successful",
      user: safeUser,
      token, // Fallback for clients where iframe blocks third-party cookies
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "An error occurred during login." });
  }
};

export const logout = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  res.clearCookie("token");
  res.status(200).json({ message: "Logout successful" });
};

export const getMe = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  res.status(200).json({ user: req.user });
};
