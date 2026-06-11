"use client";
import { useState } from "react";

export default function Contato() {
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    return (
        <main className="min-h-screen bg-white text-gray-900 px-6 py-24">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-5xl font-bold mb-6 text-center">
                    Fale com um especialista
                </h1>
                <p className="text-xl text-gray-600 mb-12 text-center">
                    Preencha o formulário abaixo e entraremos em contato com você.
                </p>

                {submitted ? (
                    <div className="text-center py-20">
                        <h2 className="text-3xl font-bold mb-4">Obrigado!</h2>
                        <p className="text-gray-600">Seu formulário foi enviado com sucesso.</p>
                    </div>
                ) : (
                    <form
                        action="https://formspree.io/f/maqnqyog"
                        method="POST"
                        className="grid gap-6"
                        onSubmit={() => setSubmitting(true)}
                    >
                        <div className="grid md:grid-cols-2 gap-6">
                            <input
                                type="text"
                                name="first_name"
                                placeholder="Nome*"
                                required
                                className="border rounded-xl px-4 py-3 w-full"
                            />
                            <input
                                type="text"
                                name="last_name"
                                placeholder="Sobrenome*"
                                required
                                className="border rounded-xl px-4 py-3 w-full"
                            />
                        </div>

                        <input
                            type="text"
                            name="company"
                            placeholder="Nome da empresa"
                            className="border rounded-xl px-4 py-3 w-full"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="E-mail*"
                            required
                            className="border rounded-xl px-4 py-3 w-full"
                        />

                        <input
                            type="text"
                            name="position"
                            placeholder="Cargo*"
                            required
                            className="border rounded-xl px-4 py-3 w-full"
                        />

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Número de telefone*"
                            required
                            className="border rounded-xl px-4 py-3 w-full"
                        />

                        <textarea
                            name="message"
                            placeholder="Mensagem*"
                            required
                            className="border rounded-xl px-4 py-3 w-full h-32 resize-none"
                        />

                        <button
                            type="submit"
                            disabled={submitting}
                            className="bg-black text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
                        >
                            {submitting ? "Enviando..." : "Enviar"}
                        </button>
                    </form>
                )}
            </div>
        </main>
    );
}
