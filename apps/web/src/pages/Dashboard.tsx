import { NavLink } from "react-router-dom";
import TxForm from "../components/TxForm";
import { useTx } from "../state/tx";
import { useEffect } from "react";
import { formatCurrency } from "../lib/format";
import Charts from "../components/Charts";

export default function Dashboard() {
    const { tx, fetchTx, loading, removeTx, repeatTx } = useTx();

    useEffect(() => { fetchTx(); }, [fetchTx]);

    const income = tx.filter(t => t.type === "INCOME").reduce((s, c) => s + Number(c.amount), 0);
    const expense = tx.filter(t => t.type === "EXPENSE").reduce((s, c) => s + Number(c.amount), 0);
    const balance = income - expense;

    const recent = tx.slice(0, 10);

    return (
        <>
            <div className="row gap mt">
                <div className="card grow">
                    <h3>Balance</h3>
                    <h1>{formatCurrency(balance)}</h1>
                </div>
                <div className="card grow">
                    <h3>Income</h3>
                    <h1 className="badge-income">{formatCurrency(income)}</h1>
                </div>
                <div className="card grow">
                    <h3>Expense</h3>
                    <h1 className="badge-expense">{formatCurrency(expense)}</h1>
                </div>
            </div>

            <div className="mt">
                <TxForm />
            </div>

            {/* Recent transactions with actions */}
            <div className="card mt">
                <div className="row-between">
                    <h3>Recent transactions</h3>
                    <NavLink to="/transactions" className="ghost">View all</NavLink>
                </div>

                {loading ? (
                    <p className="muted mt">Loading…</p>
                ) : recent.length === 0 ? (
                    <p className="muted mt">No transactions yet.</p>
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
                                {recent.map(t => (
                                    <tr key={t.id}>
                                        <td>{new Date(t.occurredAt).toLocaleString()}</td>
                                        <td><span className={t.type === "INCOME" ? "pill income" : "pill expense"}>{t.type}</span></td>
                                        <td>{t.category}</td>
                                        <td className="right">{formatCurrency(t.amount)}</td>
                                        <td>{t.note}</td>
                                        <td className="right">
                                            <div className="row gap" style={{ justifyContent: "flex-end" }}>
                                                <button className="ghost" onClick={() => repeatTx(t.id)}>Repeat</button>
                                                <button className="danger" onClick={() => removeTx(t.id)}>Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {loading ? <p className="muted mt">Loading latest…</p> : <Charts />}
        </>
    );
}
