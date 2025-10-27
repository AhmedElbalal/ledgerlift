import { useState } from "react";
import { useAuth } from "../state/auth";
import { toastError } from "../components/Toast";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
    const { login, loading } = useAuth();
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        try {
            await login({ email, password });
            nav("/"); // ✅ go to dashboard
        } catch {
            toastError("Invalid email or password");
        }
    }

    return (
        <div className="auth-wrap">
            <form className="auth-card" onSubmit={submit}>
                <h2>Login</h2>
                <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
                <p className="muted">Don’t have an account? <Link to="/register">Register</Link></p>
            </form>
        </div>
    );
}
