import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./state/auth";
import ToastContainer from "./components/Toast";
import DeleteModal from "./components/DeleteModal";

function App() {
    const { token, logout } = useAuth();
    const nav = useNavigate();

    function handleLogout() {
        logout();
        nav("/login");
    }

    return (
        <div>
            <nav className="nav primary-nav">
                <div className="logo">LedgerLift</div>
                <div className="row gap">
                    {token && (
                        <>
                            <NavLink to="/" className={({ isActive }) => isActive ? "nav-active" : ""}>
                                Dashboard
                            </NavLink>
                            <NavLink to="/transactions" className={({ isActive }) => isActive ? "nav-active" : ""}>
                                Transactions
                            </NavLink>
                            <button onClick={handleLogout} className="ghost">Logout</button>
                        </>
                    )}
                    {!token && (
                        <>
                            <NavLink to="/login" className={({ isActive }) => isActive ? "nav-active" : ""}>
                                Login
                            </NavLink>
                            <NavLink to="/register" className={({ isActive }) => isActive ? "nav-active" : ""}>
                                Register
                            </NavLink>
                        </>
                    )}
                </div>
            </nav>

            <main className="main-wrap">
                <Outlet />
            </main>

            <ToastContainer />
            <DeleteModal />
        </div>
    );
}

export default App;  // ✅ THIS LINE FIXES YOUR ERROR
