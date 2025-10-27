import { Line } from "react-chartjs-2";
import { CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Chart as ChartJS } from "chart.js";
import { useTx } from "../state/tx";
import { formatDateShort } from "../lib/format";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);
export default function ChartCard() {
    const { tx } = useTx();
    const days = [...new Set(tx.map(t => new Date(t.occurredAt).toDateString()))].sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    const incomeByDay = days.map(d => tx.filter(t => new Date(t.occurredAt).toDateString() === d && t.type === "INCOME").reduce((s, c) => s + Number(c.amount), 0));
    const expenseByDay = days.map(d => tx.filter(t => new Date(t.occurredAt).toDateString() === d && t.type === "EXPENSE").reduce((s, c) => s + Number(c.amount), 0));
    return (
        <div className="card">
            <h3>Cashflow Over Time</h3>
            <Line data={{
                labels: days.map(d => formatDateShort(new Date(d))), datasets: [
                    { label: "Income", data: incomeByDay }, { label: "Expense", data: expenseByDay }
                ]
            }} />
        </div>
    );
}
