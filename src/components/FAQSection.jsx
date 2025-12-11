import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
    {
        question: "OS PRODUTOS SÃO ORIGINAIS?",
        answer: "Sim, todos os nossos produtos são 100% originais e verificados. Trabalhamos apenas com fornecedores oficiais e parceiros credenciados. Cada item passa por um rigoroso processo de autenticação antes de ser enviado."
    },
    {
        question: "QUAL O PRAZO DE ENTREGA?",
        answer: "O prazo varia de acordo com sua região. Para São Paulo capital, oferecemos entrega expressa em até 24h. Para demais regiões e estados, o prazo médio é de 3 a 7 dias úteis após a confirmação do pagamento via SEDEX."
    },
    {
        question: "POSSO TROCAR OU DEVOLVER?",
        answer: "Absolutamente. Você tem até 7 dias corridos após o recebimento para solicitar a devolução por arrependimento, ou até 30 dias para trocas por defeito ou tamanho. O produto deve estar com a tag intacta e sem sinais de uso."
    },
    {
        question: "QUAIS AS FORMAS DE PAGAMENTO?",
        answer: "Aceitamos cartão de crédito em até 12x sem juros, PIX com 5% de desconto instantâneo e boleto bancário. Pagamentos via PIX têm aprovação imediata e prioridade no despacho."
    },
    {
        question: "COMO RASTREAR MEU PEDIDO?",
        answer: "Assim que seu pedido for despachado, você receberá um código de rastreio por e-mail e WhatsApp. Você também pode acompanhar o status em tempo real acessando a área 'Meus Pedidos' em nosso site."
    }
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-page border-b border-border">
            <div className="container mx-auto px-4 max-w-4xl">
                <h2 className="text-4xl md:text-6xl font-display font-bold uppercase italic mb-12 text-center">
                    DÚVIDAS <span className="text-accent">FREQUENTES</span>
                </h2>

                <div className="space-y-4">
                    {FAQS.map((faq, index) => (
                        <div
                            key={index}
                            className={`border border-border bg-card transition-all duration-300 ${openIndex === index ? 'border-accent' : 'hover:border-zinc-700'}`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex justify-between items-center p-6 text-left"
                            >
                                <span className={`font-display font-bold text-xl uppercase ${openIndex === index ? 'text-accent' : 'text-white'}`}>
                                    {faq.question}
                                </span>
                                {openIndex === index ?
                                    <Minus className="text-accent" /> :
                                    <Plus className="text-muted" />
                                }
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <p className="p-6 pt-0 text-muted leading-relaxed border-t border-dashed border-zinc-800">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
