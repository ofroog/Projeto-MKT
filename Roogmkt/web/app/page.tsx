// web/app/page.tsx
import Link from "next/link";
import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* HERO */}
      <section className="px-6 py-24 text-center bg-gradient-to-b from-gray-50 to-white">
        <h1 className="text-5xl font-bold mb-6">
          Seu Negócio está deixando dinheiro na mesa
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Você paga para trazer tráfego todos os dias.
          <br />
          Por que não monetizar esse espaço vendendo publicidade?
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a
            href="/contato"
            className="inline-block bg-black text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
          >
            Quero monetizar meu site
          </a>

          {/* 🔹 Botão Área do Cliente */}
          <Link
            href="/area-do-cliente"
            className="inline-block bg-gray-800 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-700 transition"
          >
            Área do Cliente
          </Link>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="px-6 py-20 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Você já tem o ativo mais valioso: tráfego
          </h2>

          <p className="text-gray-600 text-lg mb-4">
            Marcas e fornecedores pagam caro para aparecer.
            Enquanto isso, seu site recebe milhares de visitas por mês sem gerar receita extra.
          </p>

          <p className="text-gray-600 text-lg">
            Com banners patrocinados, você transforma páginas comuns
            em um novo canal de faturamento.
          </p>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-[400px] h-[600px] rounded-xl overflow-hidden border bg-white">
            <Image
              src="/imagem.png"
              alt="Exemplo de banner"
              width={400}   // largura real da imagem ou desejada
              height={600}  // altura real
              className="object-contain"
              unoptimized
              
            />
          </div>
          
        </div>
      </section>

      {/* NÚMEROS */}
      <section className="bg-black text-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-4xl font-bold">+R$5.000</h3>
            <p className="text-gray-400 mt-2">
              potencial mensal com apenas alguns banners
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">0%</h3>
            <p className="text-gray-400 mt-2">
              de impacto na operação do seu Negócio
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">100%</h3>
            <p className="text-gray-400 mt-2">
              controle seu, sem leilão, sem marketplace
            </p>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Como funciona
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="border rounded-2xl p-6">
            <h3 className="font-bold text-xl mb-2">1. Você instala o script</h3>
            <p className="text-gray-600">
              Um simples script no seu site exibe os banners automaticamente.
            </p>
          </div>

          <div className="border rounded-2xl p-6">
            <h3 className="font-bold text-xl mb-2">2. Gerencia pelo painel</h3>
            <p className="text-gray-600">
              Escolha banners, defina prioridade e acompanhe cliques.
            </p>
          </div>

          <div className="border rounded-2xl p-6">
            <h3 className="font-bold text-xl mb-2">3. Receba direto do fornecedor</h3>
            <p className="text-gray-600">
              Sem intermediação. Pagamento direto entre você e a marca.
            </p>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section
        id="contato"
        className="px-6 py-24 bg-gray-50 text-center"
      >
        <h2 className="text-4xl font-bold mb-6">
          Pronto para transformar tráfego em receita?
        </h2>

        <p className="text-gray-600 text-lg mb-8">
          Fale comigo e veja como seu e-commerce pode ganhar dinheiro
          com o espaço que já existe.
        </p>

        <a
          href="/contato"
          className="inline-block bg-black text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
        >
          Falar com especialista
        </a>
      </section>

    </main>
  );
}
