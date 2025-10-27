import { Router } from "express";
import { z } from "zod";
import { prisma } from "../prisma.js";
import { requireAuth, AuthedRequest } from "../middleware/auth.js";

const router = Router();

const txSchema = z.object({
    amount: z.number().finite(),
    type: z.enum(["INCOME", "EXPENSE"]),
    category: z.string().min(1),
    note: z.string().optional(),
    occurredAt: z.string().datetime().optional()
});

// GET /transactions  (list)
router.get("/", requireAuth, async (req: AuthedRequest, res) => {
    const list = await prisma.transaction.findMany({
        where: { userId: req.userId! },
        orderBy: { occurredAt: "desc" }
    });
    res.json(list);
});

// POST /transactions  (create)
router.post("/", requireAuth, async (req: AuthedRequest, res) => {
    const parsed = txSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
    }

    const d = parsed.data;
    const created = await prisma.transaction.create({
        data: {
            userId: req.userId!,
            amount: d.amount,
            type: d.type,
            category: d.category,
            note: d.note,
            occurredAt: d.occurredAt ? new Date(d.occurredAt) : new Date()
        }
    });

    res.status(201).json(created);
});

// DELETE /transactions/:id
router.delete("/:id", requireAuth, async (req: AuthedRequest, res) => {
    await prisma.transaction.delete({
        where: { id: req.params.id }
    });
    res.status(204).end();
});

export default router;
