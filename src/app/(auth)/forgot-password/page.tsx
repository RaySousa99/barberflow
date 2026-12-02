'use client';

import { useState } from "react";
import Link from "next/link";
import { Scissors, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import LoadingSpinner from "@/components/ui/loading-spinner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Erro",
        description: "Por favor, insira seu email.",
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Link Enviado",
        description: "Se o email estiver cadastrado, você receberá um link para redefinir sua senha.",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=1200')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
        
        <div className="relative z-10 p-12 flex flex-col justify-end">
          <h2 className="text-4xl font-bold text-white mb-4">
            Esqueceu sua senha?
          </h2>
          <p className="text-zinc-300 text-lg max-w-md">
            Não se preocupe. Insira seu e-mail e enviaremos um link para você redefinir sua senha.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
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
            <h1 className="text-2xl font-bold text-white">Recuperar Senha</h1>
            <p className="text-zinc-400 mt-2">Insira seu e-mail para continuar</p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="email" className="text-zinc-300">Email</Label>
                <div className="relative mt-1">
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="bg-zinc-900 border-zinc-800 pl-10"
                    required
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold py-6 text-base"
                disabled={loading}
              >
                {loading ? <LoadingSpinner size="sm" /> : "Enviar Link de Recuperação"}
                {!loading && <Send className="w-5 h-5 ml-2" />}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-800" />
              </div>
            </div>

            <p className="text-center text-zinc-400 text-sm">
              Lembrou da senha?{" "}
              <Link href="/login" className="text-amber-500 hover:text-amber-400 font-medium">
                Voltar para o Login
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
