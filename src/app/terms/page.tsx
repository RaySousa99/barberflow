'use client';

import { useRouter } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Logo from "@/components/logo";

export default function TermsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <div className="flex flex-col items-center mb-10">
          <Logo className="mb-6" />
          <h1 className="text-3xl font-bold text-white font-headline">Termos de Uso</h1>
          <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-bold">Última atualização: 24 de Maio de 2024</p>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 space-y-8 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              1. Aceitação dos Termos
            </h2>
            <p>
              Ao acessar e utilizar este sistema de agendamento e loja online, você concorda em cumprir e estar vinculado aos seguintes Termos de Uso. Se você não concordar com qualquer parte destes termos, por favor, não utilize nossos serviços.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">2. Descrição do Serviço</h2>
            <p>
              Nossa plataforma oferece serviços de agendamento de horários para barbearia, venda de produtos cosméticos masculinos e gestão de perfil de cliente. Reservamo-nos o direito de modificar ou descontinuar qualquer aspecto do serviço a qualquer momento.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">3. Agendamentos e Cancelamentos</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Os agendamentos estão sujeitos à disponibilidade dos profissionais.</li>
              <li>Cancelamentos devem ser feitos com no mínimo 2 horas de antecedência.</li>
              <li>O não comparecimento sem aviso prévio pode resultar na suspensão da conta ou cobrança de taxas em agendamentos futuros.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">4. Pagamentos</h2>
            <p>
              Aceitamos pagamentos via PIX e Cartão de Crédito. Todos os dados de pagamento são processados através de gateways de pagamento seguros. Não armazenamos informações sensíveis de cartões de crédito em nossos servidores.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">5. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo presente nesta plataforma, incluindo textos, gráficos, logos, ícones e imagens, é de propriedade exclusiva da nossa barbearia e está protegido pelas leis de direitos autorais.
            </p>
          </section>

          <div className="pt-8 border-t border-zinc-800 flex justify-center">
            <Button 
              onClick={() => router.back()}
              variant="outline"
              className="border-zinc-800 hover:bg-zinc-800 text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para o Cadastro
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
