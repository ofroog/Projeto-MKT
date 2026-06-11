"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
interface Banner {
    id: number;
    image_url: string;
    target_url: string;
    priority: number;
    clicks: number;
    is_active: boolean;
    user_id: number;
}

export default function Painel() {
    const [banners, setBanners] = useState<Banner[]>([]);
    const [link, setLink] = useState("");
    const [priority, setPriority] = useState(1);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState<number | null>(null);
    const [menuOpen, setMenuOpen] = useState<number | null>(null);
    const [showInsights, setShowInsights] = useState(false);
    const [insightsData, setInsightsData] = useState<any>(null);
    const [loadingInsights, setLoadingInsights] = useState(false);

    const router = useRouter();

    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;


    useEffect(() => {
        if (typeof window === "undefined") return;

        const token = localStorage.getItem("token");

        if (!token) {
            router.replace("/area-do-cliente"); // ou "/login" se preferir
        }
    }, [router]);

    
    // 🔹 Buscar banners
    useEffect(() => {
        if (!token) return;
        fetch("https://provejorv1.onrender.com/admin/banners", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => res.json())

            .then(setBanners)

            .catch(console.error);

    }, [token]);

    // 🔹 Buscar dados do usuário logado

    useEffect(() => {
        if (!token) return;
        fetch("https://provejorv1.onrender.com/auth/me", {
            headers: { Authorization: `Bearer ${token}` },

        })
            .then((res) => {

                if (!res.ok) throw new Error("Não autorizado");

                return res.json();
            })

            .then((data) => setUserId(data.id))

            .catch(console.error);
    }, [token]);


    function normalizeUrl(url: string) {
        if (!url) return url;

        if (url.startsWith("http://") || url.startsWith("https://")) {
            return url;
        }

        return `https://${url}`;
    }


    // 🔹 Criar banner
    async function handleCreateBanner() {
        if (!token || !imageFile) return alert("Envie uma imagem!");
        const formData = new FormData();
        const normalizedLink = normalizeUrl(link.trim());
        formData.append("link", normalizedLink);
        formData.append("priority", String(priority));
        formData.append("image", imageFile);
        setLoading(true);
        try {

            const res = await fetch("https://provejorv1.onrender.com/admin/banners", {

                method: "POST",

                headers: { Authorization: `Bearer ${token}` },

                body: formData,

            });
            if (!res.ok) throw new Error("Erro ao criar banner");
            const data = await res.json();
            alert("Banner criado com sucesso!");
            setShowModal(false);
            setImageFile(null);
            setLink("");
            setPriority(1);
            setBanners((prev) => [...prev, data]);
        } catch (err: any) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function openInsights(bannerId: number) {
        if (!token) return;
        setLoadingInsights(true);
        setShowInsights(true);
        try {
            const res = await fetch(
                `https://provejorv1.onrender.com/admin/banners/${bannerId}/insights`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            if (!res.ok) throw new Error("Erro ao buscar insights");
            const data = await res.json();
            setInsightsData(data);
        } catch (err: any) {
            alert(err.message);
            setShowInsights(false);
        } finally {
            setLoadingInsights(false);

        }

    }

    // 🔹 Excluir banner
    async function handleDeleteBanner(bannerId: number) {
        if (!confirm("Tem certeza que deseja excluir este banner?")) return;
        if (!token) return;
        try {
            const res = await fetch(`https://provejorv1.onrender.com/admin/banners/${bannerId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!res.ok) throw new Error("Erro ao excluir banner");
            setBanners((prev) => prev.filter((b) => b.id !== bannerId));

        } catch (err: any) {

            alert(err.message);

        }

    }

    // 🔹 Logout

    function handleLogout() {
        localStorage.removeItem("token");
        router.push("/");
    }
    return (
        <main className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Cabeçalho */}
                <section className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">Seus Banners</h1>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setShowModal(true)}
                            className="bg-black text-white px-6 py-3 rounded-xl"
                        >
                            + Criar Banner
                        </button>
                        <button
                            onClick={handleLogout}
                            className="bg-red-600 text-white px-6 py-3 rounded-xl"
                        >
                            Sair
                        </button>
                    </div>
                </section>
                {/* Lista de banners */}
                <section className="grid md:grid-cols-3 gap-6">
                    {banners && banners.length > 0 ? (
                        banners
                            .sort((a, b) => a.priority - b.priority)
                            .map((banner) => (
                                <div key={banner.id} className="bg-white rounded-xl shadow-sm overflow-hidden relative">

                                    <img src={banner.image_url} className="w-full h-40 object-cover" />
                                    <div className="p-4">
                                        <p className="text-sm font-medium">Prioridade: {banner.priority}</p>
                                        <p className="text-sm text-gray-600 break-all">{banner.target_url}</p>

                                    </div>
                                    {/* Menu três pontinhos */}
                                    <div className="absolute top-2 right-2">
                                        <button
                                            onClick={() => setMenuOpen(menuOpen === banner.id ? null : banner.id)}
                                            className="text-gray-500 hover:text-black"

                                        >
                                            ⋮

                                        </button>
                                        {menuOpen === banner.id && (
                                            <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-md z-50">
                                                <button
                                                    onClick={() => alert("Funcionalidade de editar ainda não implementada")}
                                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"

                                                >
                                                    Editar
                                                </button>
                                                <button
                                                    onClick={() => openInsights(banner.id)}
                                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"

                                                >
                                                    Insights
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteBanner(banner.id)}
                                                    className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"

                                                >
                                                    Excluir
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))
                    ) : (
                        <p className="text-gray-500 col-span-3 text-center">Você ainda não tem banners.</p>
                    )}
                </section>

                {/* Script para o cliente */}
                <section className="mt-12 bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-2xl font-bold mb-4">Script do Banner para seu Site</h2>
                    <p className="mb-2 text-gray-700">
                        1️⃣ Crie um <code>div</code> com id <b>banner-container</b> no seu site.<br />
                        2️⃣ Cole este script antes do <code>&lt;/body&gt;</code>:
                    </p>
                    <div className="flex gap-2 items-start">
                        <textarea
                            id="bannerScript"
                            readOnly
                            className="w-full border rounded-xl p-4 h-28 resize-none bg-gray-100"
                            value={
                                userId
                                    ? `<script src="https://provejorv1.onrender.com/static/banner.js" data-client-id="${userId}" data-container="banner-container"></script>`

                                    : "Carregando..."
                            }
                        />
                        <button
                            onClick={() => {
                                const textarea = document.getElementById("bannerScript") as HTMLTextAreaElement;
                                textarea.select();
                                document.execCommand("copy");
                                alert("Script copiado!");
                            }}
                            className="bg-black text-white px-6 py-2 rounded-xl mt-1"
                        >
                            Copiar
                        </button>
                    </div>
                    <p className="mt-2 text-sm text-gray-500">
                        ✅ O script exibirá os banners em ordem de prioridade e rotacionará automaticamente a cada 10s.<br />
                        ✅ Impressões e cliques são registrados automaticamente.
                    </p>
                </section>
                {/* Modal Criar Banner */}
                {showModal && (
                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                        <div className="bg-white rounded-2xl p-8 w-full max-w-lg">
                            <h2 className="text-2xl font-bold mb-4">Criar Banner</h2>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Imagem do banner</label>
                                <label className="cursor-pointer inline-block bg-gray-100 border px-4 py-2 rounded-xl hover:bg-gray-200">

                                    Selecionar imagem
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;
                                            if (!file.type.startsWith("image/")) {
                                                alert("Apenas imagens são permitidas.");
                                                return;
                                            }
                                            setImageFile(file);
                                        }}
                                    />
                                </label>
                                {imageFile && (
                                    <div className="mt-4">
                                        <p className="text-sm text-gray-600 mb-2">{imageFile.name}</p>
                                        <img
                                            src={URL.createObjectURL(imageFile)}
                                            alt="Preview"
                                            className="w-full h-40 object-cover rounded-xl border"
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2">Link</label>
                                <input
                                    value={link}
                                    onChange={(e) => setLink(e.target.value)}
                                    className="w-full border rounded-xl px-4 py-2"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2">Prioridade</label>
                                <input
                                    type="number"
                                    min={1}
                                    value={priority}
                                    onChange={(e) => setPriority(Number(e.target.value))}
                                    className="w-full border rounded-xl px-4 py-2"
                                />
                            </div>
                            <div className="flex justify-end gap-4">
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="border px-4 py-2 rounded-xl"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleCreateBanner}
                                    className="bg-black text-white px-6 py-2 rounded-xl"
                                >
                                    {loading ? "Enviando..." : "Salvar"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {showInsights && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 w-full max-w-md">
                        <h2 className="text-2xl font-bold mb-6">Insights do Banner</h2>
                        {loadingInsights ? (
                            <p>Carregando dados...</p>
                        ) : insightsData ? (
                            <div className="space-y-4">
                                <p><b>Impressões:</b> {insightsData.impressions}</p>
                                <p><b>Cliques:</b> {insightsData.clicks}</p>
                                <p><b>CTR:</b> {insightsData.ctr}%</p>
                                <p><b>IPs únicos:</b> {insightsData.unique_ips}</p>
                                <p>
                                    <b>Última atividade:</b>{" "}
                                    {insightsData.last_event
                                        ? new Date(insightsData.last_event).toLocaleString()
                                        : "Nenhuma"}
                                </p>
                            </div>
                        ) : (
                            <p>Nenhum dado encontrado</p>
                        )}
                        <div className="flex justify-end mt-6">
                            <button
                                onClick={() => setShowInsights(false)}
                                className="bg-black text-white px-6 py-2 rounded-xl"
                            >
                                Fechar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}