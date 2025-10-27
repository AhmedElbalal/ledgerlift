import { useEffect, useMemo } from "react";
import { useTx } from "../state/tx";
import { formatCurrency } from "../lib/format";
import { saveAs } from "../utils/saveAs";
import { useUI } from "../state/ui";

export default function Transactions() {
    const { tx, fetchTx, removeTx, repeatTx, loading } = useTx();
    const ui = useUI();

    useEffect(() => { fetchTx(); }, [fetchTx]);

    function exportCsv() {
        const headers = ["id", "amount", "type", "category", "note", "occurredAt"];
        const rows = tx.map(t => [t.id, t.amount, t.type, t.category, t.note ?? "", t.occurredAt]);
        const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        saveAs(blob, "transactions.csv");
    }

    const total = useMemo(() => tx.reduce((s, t) => s + (t.type === "INCOME" ? t.amount : -t.amount), 0), [tx]);

    function confirmDelete(id: string) {
        ui.open({
            title: "Are you sure? This can’t be undone.",
            message: "Deleting this transaction will permanently remove it from your ledger.",
            confirmLabel: "DELETE FOREVER",
            onConfirm: () => removeTx(id)
        });
    }

    return (
        <div className="card">
            <div className="row-between">
                <h2>All Transactions</h2>
                <div className="row gap">
                    <button onClick={exportCsv} className="ghost">Export CSV</button>
                    <span className="badge">Net: {formatCurrency(total)}</span>
                </div>
            </div>

            {loading ? (
                <p className="muted mt">Loading...</p>
            ) : (
                <div className="table-wrap mt">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>When</th>
                                <th>Type</th>
                                <th>Category</th>
                                <th className="right">Amount</th>
                                <th>Note</th>
                                <th className="right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tx.map(t => (
                                <tr key={t.id}>
                                    <td>{new Date(t.occurredAt).toLocaleString()}</td>
                                    <td><span className={t.type === "INCOME" ? "pill income" : "pill expense"}>{t.type}</span></td>
                                    <td>{t.category}</td>
                                    <td className="right">{formatCurrency(t.amount)}</td>
                                    <td>{t.note}</td>
                                    <td className="right">
                                        <div className="row gap" style={{ justifyContent: "flex-end" }}>
                                            <button className="ghost" onClick={() => repeatTx(t.id)}>Repeat</button>
                                            <button className="danger" onClick={() => confirmDelete(t.id)}>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {tx.length === 0 && (
                                <tr><td colSpan={6} style={{ textAlign: "center" }} className="muted">No transactions yet.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
