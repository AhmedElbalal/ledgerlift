import express, { Request, Response } from "express";
import cors from "cors";
import { ENV } from "./env.js";
import auth from "./routes/auth.js";
import users from "./routes/users.js";
import transactions from "./routes/transactions.js";

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}));
app.use(express.json());

app.get("/health", (_: Request, res: Response) => res.json({ ok: true }));

app.use("/auth", auth);
app.use("/users", users);
app.use("/transactions", transactions);

app.use((_: Request, res: Response) => {
    res.status(404).json({ error: "Not found" });
});

app.listen(ENV.PORT, () => {
    console.log(`LedgerLift server running at http://localhost:${ENV.PORT}`);
});
