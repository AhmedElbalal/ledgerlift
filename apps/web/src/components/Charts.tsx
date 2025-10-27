import { useMemo, useRef, useEffect } from "react";
import { useTx } from "../state/tx";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale, LinearScale, BarElement, Tooltip, Legend,
    ChartOptions, ScriptableContext, Chart as ChartType, ChartData
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Charts() {
    const { tx } = useTx();
    const chartRef = useRef<ChartType<"bar"> | null>(null);

    const byCategory = useMemo(() => {
        const map: Record<string, { income: number; expense: number }> = {};
        for (const t of tx) {
            if (!map[t.category]) map[t.category] = { income: 0, expense: 0 };
            if (t.type === "INCOME") map[t.category].income += t.amount;
            else map[t.category].expense += t.amount;
        }
        const labels = Object.keys(map);
        const income = labels.map((l) => map[l].income);
        const expense = labels.map((l) => map[l].expense);
        return { labels, income, expense };
    }, [tx]);

    function makeGradient(
        ctx: CanvasRenderingContext2D,
        area: { top: number; bottom: number },
        from: string,
        to: string
    ) {
        const g = ctx.createLinearGradient(0, area.top, 0, area.bottom);
        g.addColorStop(0, from);
        g.addColorStop(1, to);
        return g;
    }

    const data: ChartData<"bar", number[], string> = {
        labels: byCategory.labels,
        datasets: [
            {
                label: "Income",
                data: byCategory.income,
                backgroundColor: (ctx: ScriptableContext<"bar">) => {
                    const chart = ctx.chart;
                    const { ctx: canvas, chartArea } = chart;
                    if (!chartArea) return "#007bff";
                    return makeGradient(canvas as CanvasRenderingContext2D, chartArea, "#007bff", "#66aaff");
                },
                borderColor: "#007bff",
                borderWidth: 1,
                borderRadius: 8,
                barThickness: "flex" as const,     // ✅ literal type
                categoryPercentage: 0.7,
                barPercentage: 0.8,
            },
            {
                label: "Expense",
                data: byCategory.expense,
                backgroundColor: (ctx: ScriptableContext<"bar">) => {
                    const chart = ctx.chart;
                    const { ctx: canvas, chartArea } = chart;
                    if (!chartArea) return "#ff4d4d";
                    return makeGradient(canvas as CanvasRenderingContext2D, chartArea, "#ff4d4d", "#ff9999");
                },
                borderColor: "#ff4d4d",
                borderWidth: 1,
                borderRadius: 8,
                barThickness: "flex" as const,     // ✅ literal type
                categoryPercentage: 0.7,
                barPercentage: 0.8,
            },
        ],
    };

    const options: ChartOptions<"bar"> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: "top", labels: { boxWidth: 14, boxHeight: 14 } },
            tooltip: {
                enabled: true,
                backgroundColor: "rgba(0,0,0,0.8)",
                padding: 10,
                cornerRadius: 6,
                displayColors: true,
            },
        },
        layout: { padding: 8 },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: "rgba(0,0,0,0.06)" },
                ticks: { precision: 0 },
            },
            x: {
                grid: { display: false },
                ticks: { maxRotation: 40, minRotation: 0 },
            },
        },
    };

    useEffect(() => {
        chartRef.current?.update();
    }, [byCategory.labels.length]);

    return (
        <div className="card chart-card mt">
            <div className="chart-280">
                <Bar ref={chartRef} data={data} options={options} />
            </div>
        </div>
    );
}
