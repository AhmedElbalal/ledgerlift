import { useState } from "react";
import { useAuth } from "../state/auth";
import { toastError } from "../components/Toast";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
    const { register, loading } = useAuth();
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        try {
            await register({ name, email, password });
            nav("/"); // ✅ go to dashboard
        } catch {
            toastError("Registration failed");
        }
    }

    return (
        <div className="auth-wrap">
            <form className="auth-card" onSubmit={submit}>
                <h2>Create Account</h2>
                <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit" disabled={loading}>{loading ? "Creating..." : "Register"}</button>
                <p className="muted">Already have an account? <Link to="/login">Login</Link></p>
            </form>
        </div>
    );
}
