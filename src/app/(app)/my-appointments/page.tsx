'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MyAppointmentsPage() {
  const router = useRouter();

  useEffect(() => {
    // Redireciona para a nova página inicial que agora contém os agendamentos
    router.replace("/dashboard");
  }, [router]);

  return null;
}
