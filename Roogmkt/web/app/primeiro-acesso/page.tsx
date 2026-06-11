"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PrimeiroAcesso() {
    const [password, setPassword] = useState("");
    const router = useRouter();

    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

    async function handleChange(e: React.FormEvent) {
        e.preventDefault();
        if (!token) {
            alert("Sessão expirada. Faça login novamente.");
            router.push("/area-do-cliente");
            return;
        }

        if (password.length < 6) {
            alert("A senha deve ter pelo menos 6 caracteres.");
            return;
        }

        try {
            // CORREÇÃO: Adicionada a barra "/" no final de auth/change-password/
            const res = await fetch("https://provejorv1.onrender.com/auth/change-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ new_password: password }),
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                throw new Error(errorData.detail || "Erro ao trocar senha");
            }

            alert("Senha atualizada com sucesso!");
            router.push("/painel");
        } catch (err: any) {
            alert(err.message);
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
            <form onSubmit={handleChange} className="bg-white p-10 rounded-2xl shadow-md w-full max-w-md">
                <h1 className="text-2xl font-bold mb-2 text-center">Crie sua nova senha</h1>
                <p className="text-gray-600 text-center mb-8">Por segurança, altere sua senha temporária no primeiro acesso.</p>

                <div className="mb-6">
                    <label className="block text-sm font-medium mb-1">Nova Senha</label>
                    <input
                        type="password"
                        required
                        className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Mínimo 6 caracteres"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
                >
                    Salvar senha
                </button>
            </form>
        </main>
    );
}