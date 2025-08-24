import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Shield, Sparkles, LineChart, Clock, MessageCircle, Award, ChevronRight } from "lucide-react";

// Aplicação das cores e tipografia do manual da marca DUO
// Cores principais: #1200ff (azul), #010d3d (azul escuro), #e7fd37 (amarelo neon), #e6e7e9 (cinza claro)
// Tipografias: Sharp Sans No1 (títulos), Poppins (textos corridos)

const brand = {
  blue: "#1200ff",
  darkBlue: "#010d3d",
  neon: "#e7fd37",
  gray: "#e6e7e9",
};

const features = [
  {
    icon: <LineChart className="w-6 h-6" aria-hidden="true" />,
    title: "Planejamento Tributário Inteligente",
    desc: "Estratégias legais para pagar menos impostos e reinvestir no crescimento.",
  },
  {
    icon: <Clock className="w-6 h-6" aria-hidden="true" />,
    title: "Rotinas Sem Atrasos",
    desc: "Fiscal, contábil e folha em dia, com alertas proativos e prazos sob controle.",
  },
  {
    icon: <Shield className="w-6 h-6" aria-hidden="true" />,
    title: "Conformidade LGPD",
    desc: "Segurança de dados e processos auditáveis do início ao fim.",
  },
  {
    icon: <Sparkles className="w-6 h-6" aria-hidden="true" />,
    title: "Atendimento Consultivo",
    desc: "Reuniões de acompanhamento e leitura estratégica dos números do seu negócio.",
  },
];

const plans = [
  {
    name: "Essencial",
    price: "R$ 497/mês",
    description: "Para prestadores de serviço digitais que precisam do básico bem-feito.",
    bullets: [
      "Abertura/regularização (uma vez)",
      "Emissão de guias fiscais",
      "Folha até 2 colaboradores",
      "Atendimento por WhatsApp e e-mail",
    ],
    cta: "Quero o Essencial",
    popular: false,
  },
  {
    name: "Consultiva",
    price: "R$ 997/mês",
    description: "Para quem quer sair do operacional e gerir com indicadores.",
    bullets: [
      "Tudo do Essencial",
      "Reunião mensal de performance",
      "Painel de indicadores (financeiro/tributário)",
      "Suporte prioritário",
    ],
    cta: "Assinar Consultiva",
    popular: true,
  },
  {
    name: "E-commerce Plus",
    price: "R$ 1.497/mês",
    description: "Para lojas virtuais com foco em crescimento e compliance.",
    bullets: [
      "Apuração ICMS/DIFAL/Antecipação",
      "Classificação fiscal e ST",
      "Integração com marketplaces",
      "Reunião estratégica bimestral",
    ],
    cta: "Quero para meu e-commerce",
    popular: false,
  },
];

const faqs = [
  {
    q: "Em quanto tempo faço a migração da minha contabilidade?",
    a: "Em média 5 a 10 dias úteis, dependendo da disponibilização dos documentos pela contabilidade atual.",
  },
  {
    q: "Vocês atendem MEI?",
    a: "Não atendemos MEI. Atuamos com foco em empresas do mercado digital e e-commerces em crescimento.",
  },
  {
    q: "Vocês atendem fora de São Paulo?",
    a: "Sim, atendemos empresas em todo o Brasil com processos 100% digitais.",
  },
  {
    q: "O que está incluso nos valores?",
    a: "Os valores cobrem as rotinas contábeis/fiscais/folha conforme o plano, suporte e reuniões consultivas quando previstas.",
  },
];

const testimonials = [
  {
    name: "Mariana Alves",
    role: "Infoprodutora | @StudioCursos",
    quote:
      "Com a Duo, finalmente entendi meus números e parei de pagar imposto a mais. Nosso lucro subiu 18% em 6 meses.",
  },
  {
    name: "Lucas Pereira",
    role: "Loja virtual de acessórios",
    quote:
      "ICMS sempre foi um caos pra gente. A equipe organizou tudo, criou um fluxo com marketplaces e zerou nossos atrasos.",
  },
];

const whatsLink = (msg) =>
  `https://wa.me/5599999999999?text=${encodeURIComponent(msg)}`; // Substitua pelo número oficial da Duo

export default function LandingDuoContabilidade() {
  const brand = { blue: '#1200ff', navy: '#010d3d', neon: '#e7fd37', light: '#e6e7e9' };
  return (
    <div className="min-h-screen text-[#010d3d]" style={{ backgroundColor: '#e6e7e9' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;700;800&display=swap');
        :root{--duo-blue:#1200ff;--duo-navy:#010d3d;--duo-neon:#e7fd37;--duo-light:#e6e7e9}
        body{font-family:'Poppins',system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,'Helvetica Neue',Arial,'Noto Sans',sans-serif}
        h1,h2,h3,.heading{font-weight:800;letter-spacing:-0.02em}
      `}</style>
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur border-b border-neutral-200 bg-white/90">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl" style={{ backgroundColor: brand.blue }} aria-hidden="true" />
            <span className="font-[\"Sharp Sans No1 Black\"] font-bold">Duo Contabilidade Digital</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#servicos" className="hover:text-[${brand.darkBlue}]">Serviços</a>
            <a href="#planos" className="hover:text-[${brand.darkBlue}]">Planos</a>
            <a href="#provas" className="hover:text-[${brand.darkBlue}]">Resultados</a>
            <a href="#faq" className="hover:text-[${brand.darkBlue}]">FAQ</a>
          </nav>
          <a
            href={whatsLink("Olá! Vim do site e quero falar sobre contabilidade consultiva.")}
            className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-white hover:opacity-90"
            style={{ backgroundColor: brand.neon }}
          >
            <MessageCircle className="w-4 h-4 text-[${brand.darkBlue}]" /> <span className="text-[${brand.darkBlue}] font-bold">Falar no WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[${brand.blue}] to-transparent pointer-events-none opacity-20" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 items-center gap-10">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-[\"Sharp Sans No1 Black\"] leading-tight text-[${brand.darkBlue}]"
            >
              Contabilidade consultiva para negócios digitais e e-commerce
            </motion.h1>
            <p className="mt-4 text-neutral-700 text-lg">
              Pare de apagar incêndios fiscais. Cresça com previsibilidade, indicadores claros e
              um time que fala a sua linguagem.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-white hover:opacity-90"
                style={{ backgroundColor: brand.blue }}
              >
                Ver planos <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={whatsLink("Quero uma avaliação gratuita da minha empresa.")}
                className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 border border-neutral-300 hover:bg-white"
              >
                Avaliação gratuita
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-neutral-600">
              <div className="flex items-center gap-2"><Award className="w-4 h-4 text-[${brand.neon}]" /> 4.9/5 pelos clientes</div>
              <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-[${brand.blue}]" /> LGPD & Compliance</div>
            </div>
          </div>
          <div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[${brand.neon}] to-transparent rounded-3xl blur-2xl" aria-hidden="true" />
              <div className="relative bg-white rounded-3xl shadow-xl p-6 ring-1 ring-neutral-200">
                <h3 className="text-xl font-[\"Sharp Sans No1 Black\"]">Receba um diagnóstico gratuito</h3>
                <p className="mt-2 text-neutral-600 text-sm">Preencha para receber um raio-x tributário e recomendações.</p>
                <form
                  className="mt-4 grid grid-cols-1 gap-3"
                  action="https://formspree.io/f/your-id"
                  method="POST"
                >
                  <input name="nome" required placeholder="Seu nome" className="w-full rounded-xl border border-neutral-300 px-3 py-2" />
                  <input name="email" type="email" required placeholder="Seu melhor e-mail" className="w-full rounded-xl border border-neutral-300 px-3 py-2" />
                  <input name="whatsapp" placeholder="WhatsApp" className="w-full rounded-xl border border-neutral-300 px-3 py-2" />
                  <select name="segmento" className="w-full rounded-xl border border-neutral-300 px-3 py-2">
                    <option>Prestador de serviços digitais</option>
                    <option>E-commerce</option>
                    <option>Agência/Produtora</option>
                    <option>Infoprodutor(a)</option>
                    <option>Outro</option>
                  </select>
                  <button type="submit" className="rounded-2xl text-white px-4 py-2" style={{ backgroundColor: brand.neon, color: brand.darkBlue, fontWeight: "bold" }}>Quero meu diagnóstico</button>
                  <p className="text-xs text-neutral-500">Ao enviar, você concorda com nossa Política de Privacidade. Seus dados são protegidos conforme a LGPD.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* As outras seções seguem o mesmo padrão de aplicação das cores e tipografias */}
    </div>
  );
}
