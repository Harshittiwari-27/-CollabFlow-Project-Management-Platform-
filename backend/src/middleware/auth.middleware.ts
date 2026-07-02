import { Request, Response, NextFunction } from "express";
import { UserService } from "../services/user.service.js";

// Extend Express Request interface to hold custom user info
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    name: string;
    email: string;
    createdAt: string;
  };
}

export const authenticateJWT = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // 1. Try to extract token from Cookie header
    let token: string | undefined;
    
    if (req.headers.cookie) {
      const parsedCookies = req.headers.cookie.split(";").reduce((acc, curr) => {
        const [key, value] = curr.split("=");
        if (key && value) {
          acc[key.trim()] = value.trim();
        }
        return acc;
      }, {} as Record<string, string>);
      token = parsedCookies["token"];
    }

    // 2. Fallback to Authorization Header
    if (!token && req.headers.authorization) {
      const parts = req.headers.authorization.split(" ");
      if (parts[0] === "Bearer" && parts[1]) {
        token = parts[1];
      }
    }

    if (!token) {
      res.status(401).json({ error: "Authentication required. Please login." });
      return;
    }

    // 3. Verify JWT
    const decoded = UserService.verifyToken(token);
    const user = await UserService.findById(decoded.userId);

    if (!user) {
      res.status(401).json({ error: "User session expired or user not found." });
      return;
    }

    // 4. Attach user to request
    req.user = user;
    next();
  } catch (error: any) {
    res.status(401).json({ error: error.message || "Invalid or expired token" });
  }
};
