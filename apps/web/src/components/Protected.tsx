import { ReactNode, useEffect } from "react";
import { useAuth } from "../state/auth";
import { useNavigate } from "react-router-dom";

export default function Protected({ children }: { children: ReactNode }) {
    const { token } = useAuth();
    const nav = useNavigate();

    useEffect(() => {
        if (!token) nav("/login");
    }, [token, nav]);

    if (!token) return null;
    return <>{children}</>;
}
