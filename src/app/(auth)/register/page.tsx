'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Scissors, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();

  const handleRegister = () => {
    router.push('/complete-registration');
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 mb-4">
              <Scissors className="w-8 h-8 text-black" />
            </div>
            <h1 className="text-2xl font-bold text-white">BarberShop</h1>
            <p className="text-zinc-400 mt-2">Crie sua conta</p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-zinc-300">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 text-sm font-bold">1</div>
                <span>Cadastro rápido com seu email</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 text-sm font-bold">2</div>
                <span>Complete seu perfil com telefone</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 text-sm font-bold">3</div>
                <span>Receba seu código de cliente único</span>
              </div>
            </div>

            <Button
              onClick={handleRegister}
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold py-6 text-base"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Criar Conta
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-800" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-zinc-900/50 text-zinc-500">ou</span>
              </div>
            </div>

            <p className="text-center text-zinc-400 text-sm">
              Já tem uma conta?{" "}
              <Link href="/login" className="text-amber-500 hover:text-amber-400 font-medium">
                Entrar
              </Link>
            </p>
          </div>

          <p className="text-center text-zinc-600 text-xs mt-6">
            Ao criar sua conta, você concorda com nossos Termos de Serviço e Política de Privacidade.
          </p>
        </motion.div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-l from-zinc-950 via-zinc-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
        
        <div className="relative z-10 p-12 flex flex-col justify-end items-end text-right">
          <h2 className="text-4xl font-bold text-white mb-4">
            Junte-se a nós
          </h2>
          <p className="text-zinc-300 text-lg max-w-md">
            Crie sua conta e tenha acesso a agendamentos exclusivos, promoções e muito mais.
          </p>
        </div>
      </div>
    </div>
  );
}
