import { create } from "zustand";

type ConfirmState = {
    isOpen: boolean;
    title: string;
    message?: string;
    confirmLabel: string;
    onConfirm?: () => void;
    open: (p: { title: string; message?: string; confirmLabel?: string; onConfirm: () => void }) => void;
    close: () => void;
};

export const useUI = create<ConfirmState>((set, get) => ({
    isOpen: false,
    title: "",
    message: undefined,
    confirmLabel: "DELETE FOREVER",
    onConfirm: undefined,

    open({ title, message, confirmLabel, onConfirm }) {
        set({
            isOpen: true,
            title,
            message,
            confirmLabel: confirmLabel ?? "DELETE FOREVER",
            onConfirm
        });
    },

    close() {
        set({ isOpen: false, title: "", message: undefined, onConfirm: undefined });
    }
}));
