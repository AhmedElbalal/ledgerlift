import { useUI } from "../state/ui";

export default function DeleteModal() {
    const { isOpen, title, message, confirmLabel, onConfirm, close } = useUI();
    if (!isOpen) return null;

    function confirm() {
        try { onConfirm?.(); } finally { close(); }
    }

    return (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
            <div className="modal">
                <h3>{title}</h3>
                {message && <p className="muted mt-sm">{message}</p>}
                <div className="modal-actions">
                    <button className="full-danger" onClick={confirm}>{confirmLabel}</button>
                    <a className="cancel-link" onClick={close}>Cancel</a>
                </div>
            </div>
        </div>
    );
}
