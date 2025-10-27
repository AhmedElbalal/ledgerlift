import { create } from "zustand";
import { api } from "../services/api";

type User = { id: string; email: string; name: string };

type AuthState = {
    token: string | null;
    user: User | null;
    loading: boolean;
    login: (p: { email: string; password: string }) => Promise<void>;
    register: (p: { name: string; email: string; password: string }) => Promise<void>;
    logout: () => void;
};

export const useAuth = create<AuthState>((set) => ({
    token: typeof localStorage !== "undefined" ? localStorage.getItem("token") : null,
    user: null,
    loading: false,

    async login({ email, password }) {
        set({ loading: true });
        try {
            const res = await api.post<{ token: string; user: User }>("/auth/login", { email, password });
            localStorage.setItem("token", res.data.token);
            set({ token: res.data.token, user: res.data.user });
        } finally {
            set({ loading: false });
        }
    },

    async register({ name, email, password }) {
        set({ loading: true });
        try {
            const res = await api.post<{ token: string; user: User }>("/auth/register", { name, email, password });
            localStorage.setItem("token", res.data.token);
            set({ token: res.data.token, user: res.data.user });
        } finally {
            set({ loading: false });
        }
    },

    logout() {
        localStorage.removeItem("token");
        set({ token: null, user: null });
    }
}));
