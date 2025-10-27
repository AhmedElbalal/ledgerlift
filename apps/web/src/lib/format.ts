export function formatCurrency(n: number) { return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n); }
export function formatDateShort(d: Date) { return d.toLocaleDateString(undefined, { month: "short", day: "numeric" }); }
