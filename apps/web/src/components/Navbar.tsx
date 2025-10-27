import { Link } from "react-router-dom";
import { useAuth } from "../state/auth";
export default function Navbar({ onLogout }: { onLogout(): void }) {
    const { token } = useAuth();
    return (
        <div className="nav">
            <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                    <Link to="/">LedgerLift</Link>
                    {token && (<>
                        <Link to="/" style={{ marginLeft: 16 }}>Dashboard</Link>
                        <Link to="/transactions" style={{ marginLeft: 16 }}>Transactions</Link>
                    </>)}
                </div>
                <div>
                    {!token ? (<>
                        <Link to="/login">Login</Link>
                        <Link to="/register" style={{ marginLeft: 16 }}>Register</Link>
                    </>) : (<button onClick={onLogout}>Logout</button>)}
                </div>
            </div>
        </div>
    )
}
