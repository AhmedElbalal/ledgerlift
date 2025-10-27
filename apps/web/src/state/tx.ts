import { create } from "zustand";
import { api } from "../services/api";
import { toastSuccess } from "../components/Toast";

export type Tx = {
    id: string;
    amount: number;
    type: "INCOME" | "EXPENSE";
    category: string;
    note?: string;
    occurredAt: string;
};

type MakeTx = { amount: number; type: "INCOME" | "EXPENSE"; category: string; note?: string };

type TxState = {
    tx: Tx[];
    loading: boolean;
    fetchTx: () => Promise<void>;
    createTx: (d: MakeTx) => Promise<void>;
    removeTx: (id: string) => Promise<void>;
    repeatTx: (id: string) => Promise<void>;
};

export const useTx = create<TxState>((set, get) => ({
    tx: [],
    loading: false,

    async fetchTx() {
        try {
            set({ loading: true });
            const res = await api.get<Tx[]>("/transactions");
            set({ tx: res.data });
        } finally {
            set({ loading: false });
        }
    },

    async createTx(d) {
        const res = await api.post<Tx>("/transactions", d);
        set({ tx: [res.data, ...get().tx] });
        toastSuccess("Transaction added");
    },

    async removeTx(id) {
        await api.delete(`/transactions/${id}`);
        set({ tx: get().tx.filter((t) => t.id !== id) });
        toastSuccess("Transaction deleted");
    },

    async repeatTx(id) {
        const t = get().tx.find((x) => x.id === id);
        if (!t) return;
        const res = await api.post<Tx>("/transactions", {
            amount: t.amount,
            type: t.type,
            category: t.category,
            note: t.note ? `Repeat of ${t.note}` : "Repeat",
        });
        set({ tx: [res.data, ...get().tx] });
        toastSuccess("Transaction repeated");
    }
}));
