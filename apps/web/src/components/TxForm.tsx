import { useState } from "react";
import { useTx } from "../state/tx";

export default function TxForm() {
    const { createTx } = useTx();
    const [amount, setAmount] = useState<number | "">("");
    const [type, setType] = useState<"INCOME" | "EXPENSE">("INCOME");
    const [category, setCategory] = useState("");
    const [note, setNote] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (amount === "" || isNaN(Number(amount)) || Number(amount) <= 0) return;
        if (!category.trim()) return;
        setSubmitting(true);
        try {
            await createTx({ amount: Number(amount), type, category: category.trim(), note: note.trim() || undefined });
            setAmount("");
            setCategory("");
            setNote("");
            setType("INCOME");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="tx-form">
            <input
                type="number"
                min="0.01" step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value === "" ? "" : parseFloat(e.target.value))}
                placeholder="Amount"
                aria-label="Amount"
                required
            />

            <select
                value={type}
                onChange={(e) => setType(e.target.value as "INCOME" | "EXPENSE")}
                aria-label="Transaction type"
            >
                <option value="INCOME">INCOME</option>
                <option value="EXPENSE">EXPENSE</option>
            </select>

            <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Category"
                aria-label="Category"
                required
            />

            <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Note (optional)"
                aria-label="Note"
            />

            <button type="submit" disabled={submitting}>
                {submitting ? "Adding..." : "Add Transaction"}
            </button>
        </form>
    );
}
