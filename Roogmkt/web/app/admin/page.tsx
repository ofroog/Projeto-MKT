"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
    id: number;
    email: string;
    is_admin: boolean;
    must_change_password: boolean;
};

export default function AdminPanel() {
    const [users, setUsers] = useState<User[]>([]);
    const [email, setEmail] = useState("");
    const [result, setResult] = useState("");
    const router = useRouter();

    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

    async function fetchUsers() {
        const res = await fetch("https://provejorv1.onrender.com/admin/users", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!res.ok) {
            console.error("Erro ao buscar usuários");
            setUsers([]);
            return;
        }

        const data = await res.json();
        if (Array.isArray(data)) {
            setUsers(data);
        } else {
            setUsers([]);
        }
    }

    function handleLogout() {
        localStorage.removeItem("token");
        router.push("/");
    }

    async function createUser() {
        const res = await fetch(
            `https://provejorv1.onrender.com/admin/create-user/?email=${email}`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await res.json();
        setResult(`Senha temporária: ${data.temporary_password}`);
        setEmail("");
        fetchUsers();
    }

    async function resetPassword(email: string) {
        const res = await fetch(
            `https://provejorv1.onrender.com/admin/reset-password/?email=${email}`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await res.json();
        alert(`Nova senha: ${data.temporary_password}`);
    }

    async function deleteUser(userId: number) {
        if (!confirm("Tem certeza que deseja excluir este usuário?")) return;

        const res = await fetch(
            `https://provejorv1.onrender.com/admin/delete-user/${userId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (!res.ok) {
            alert("Erro ao excluir usuário");
            return;
        }

        fetchUsers();
    }

    useEffect(() => {
        if (!token) {
            router.push("/area-do-cliente");
            return;
        }

        fetch("https://provejorv1.onrender.com/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then((user) => {
                if (!user.is_admin) {
                    router.push("/painel");
                    return;
                }
                fetchUsers();
            })
            .catch(() => {
                router.push("/area-do-cliente");
            });
    }, []);

    return (
        <main className="p-10 max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold mb-6">Painel Admin</h1>
                <button onClick={handleLogout} className="bg-red-600 text-white px-6 py-2 rounded-xl">
                    Sair
                </button>
            </div>

            <div className="flex gap-4 mb-6">
                <input
                    className="border p-2 rounded w-full"
                    placeholder="Email do cliente"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button onClick={createUser} className="bg-black text-white px-4 rounded">
                    Criar
                </button>
            </div>

            {result && <p className="mb-4 text-green-600">{result}</p>}

            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="p-2">Email</th>
                        <th className="p-2">Admin</th>
                        <th className="p-2">Trocar Senha</th>
                        <th className="p-2">Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.id} className="border-t">
                            <td className="p-2">{u.email}</td>
                            <td className="p-2">{u.is_admin ? "Sim" : "Não"}</td>
                            <td className="p-2">{u.must_change_password ? "Sim" : "Não"}</td>
                            <td className="p-2">
                                <button onClick={() => resetPassword(u.email)} className="text-red-600 mr-4">
                                    Resetar senha
                                </button>
                                {!u.is_admin && (
                                    <button onClick={() => deleteUser(u.id)} className="text-red-600">
                                        Excluir
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </main>
    );
}
