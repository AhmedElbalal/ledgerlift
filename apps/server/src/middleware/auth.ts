import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ENV } from "../env.js";

export interface AuthedRequest extends Request {
    userId?: string;
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
    const auth = req.headers.authorization;
    if (!auth?.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const token = auth.substring("Bearer ".length);
    try {
        const decoded = jwt.verify(token, ENV.JWT_SECRET) as { sub: string };
        req.userId = decoded.sub;
        next();
    } catch {
        return res.status(401).json({ error: "Invalid token" });
    }
}
