import { useEffect, useState } from "react";

let toastId = 0;

export function toastSuccess(message: string) {
    window.dispatchEvent(new CustomEvent("toast", { detail: { type: "success", message } }));
}
export function toastError(message: string) {
    window.dispatchEvent(new CustomEvent("toast", { detail: { type: "error", message } }));
}

export default function ToastContainer() {
    const [toasts, setToasts] = useState<{ id: number; type: "success" | "error"; message: string }[]>([]);

    useEffect(() => {
        function handler(e: any) {
            const id = ++toastId;
            setToasts((t) => [...t, { id, type: e.detail.type, message: e.detail.message }]);
            setTimeout(() => setToasts((t) => t.filter((toast) => toast.id !== id)), 3500);
        }
        window.addEventListener("toast", handler);
        return () => window.removeEventListener("toast", handler);
    }, []);

    return (
        <div className="toast-container">
            {toasts.map((t) => (
                <div key={t.id} className={`toast toast-${t.type}`}>
                    {t.message}
                </div>
            ))}
        </div>
    );
}
