import { Router } from "express";
import { requireAuth, AuthedRequest } from "../middleware/auth.js";
import { prisma } from "../prisma.js";

const router = Router();
router.get("/me", requireAuth, async (req: AuthedRequest, res) => {
    const me = await prisma.user.findUnique({ where: { id: req.userId! }, select: { id: true, email: true, name: true, createdAt: true } });
    res.json(me);
});
export default router;
