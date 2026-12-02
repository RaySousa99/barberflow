'use client';

import { useRouter } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Logo from "@/components/logo";

export default function PrivacyPage() {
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
          <h1 className="text-3xl font-bold text-white font-headline">Política de Privacidade</h1>
          <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest font-bold">Última atualização: 24 de Maio de 2024</p>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 space-y-8 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              1. Coleta de Informações
            </h2>
            <p>
              Coletamos informações pessoais que você nos fornece voluntariamente ao se cadastrar, tais como: nome completo, endereço de e-mail, número de telefone e histórico de agendamentos.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">2. Uso das Informações</h2>
            <p>
              As informações coletadas são utilizadas para:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2 mt-3">
              <li>Processar e confirmar seus agendamentos de horários.</li>
              <li>Enviar notificações de confirmação e lembretes via WhatsApp ou E-mail.</li>
              <li>Processar compras de produtos em nossa loja.</li>
              <li>Melhorar nossos serviços e atendimento ao cliente.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">3. Proteção de Dados</h2>
            <p>
              Implementamos uma variedade de medidas de segurança para manter a segurança de suas informações pessoais. Utilizamos criptografia para proteger dados sensíveis transmitidos online.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">4. Compartilhamento com Terceiros</h2>
            <p>
              Não vendemos, trocamos ou transferimos para terceiros suas informações de identificação pessoal. Isso não inclui parceiros de confiança que nos auxiliam na operação do nosso site (como processadores de pagamento), desde que essas partes concordem em manter essas informações confidenciais.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">5. Seus Direitos</h2>
            <p>
              Você tem o direito de acessar, corrigir ou excluir suas informações pessoais a qualquer momento através do seu painel de controle na seção "Minha Conta".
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
