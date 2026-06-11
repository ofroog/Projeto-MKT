"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AreaDoCliente() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();

        try {
            const res = await fetch("https://provejorv1.onrender.com/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                throw new Error("Email ou senha incorretos");
            }

            const data = await res.json();

            localStorage.setItem("token", data.access_token);

            if (data.must_change_password) {
                router.push("/primeiro-acesso");
            } else if (data.is_admin) {
                router.push("/admin");
            } else {
                router.push("/painel");
                alert("Login realizado com sucesso!");
            }
        } catch (err: any) {
            alert(err.message);
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
            <div className="bg-white p-10 rounded-2xl shadow-md w-full max-w-md">
                <h1 className="text-3xl font-bold text-center mb-6">Área do Cliente</h1>
                <p className="text-gray-600 text-center mb-8">
                    Acesse seu painel de publicidade
                </p>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Senha
                        </label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
                    >
                        Entrar
                    </button>
                </form>
            </div>
        </main>
    );
}
