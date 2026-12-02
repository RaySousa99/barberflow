# BarberFlow

Sistema de gestão e agendamento para barbearias: o cliente agenda pelo celular e compra produtos, e o dono controla agenda, serviços, combos, cupons, pedidos, clientes e a identidade visual da barbearia.

![Capa do BarberFlow](docs/img/capa.webp)

> **Protótipo funcional:** roda inteiro no navegador com dados de exemplo (sem servidor). A integração com Firebase (Auth e Firestore) e o envio automático de mensagens no WhatsApp estão preparados para a próxima etapa.

## Funcionalidades

**Para o cliente**
- Página inicial da barbearia com serviços e chamada para agendar
- **Agendamento em 4 passos:** serviço, data, horário e confirmação, com resumo do pedido
- Adicionais (combos) como pezinho, sobrancelha e hidratação
- Pagamento por PIX, cartão ou na barbearia (simulado)
- Meus agendamentos (próximos, anteriores e cancelados), loja de produtos, pedidos e perfil

**Para o dono (painel administrativo)**
- **Dashboard** com agendamentos do dia, receita do mês, clientes e próximos horários
- Gerenciar agendamentos com status (confirmado, aguardando pagamento) e busca
- Agenda de horários, serviços, combos, produtos, pedidos, clientes e cupons
- **Personalização da marca:** nome, ícone e cores da barbearia aplicados em todo o site

## Telas

| | |
|---|---|
| ![Início](docs/img/01-inicio.webp) Página inicial | ![Dashboard](docs/img/03-admin-dashboard.webp) Dashboard do dono |
| ![Agendamentos](docs/img/04-admin-agendamentos.webp) Gerenciar agendamentos | ![Serviços](docs/img/05-admin-servicos.webp) Serviços |
| ![Produtos](docs/img/06-admin-produtos.webp) Produtos | ![Configurações](docs/img/08-admin-configuracoes.webp) Configurações e marca |
| ![Painel do cliente](docs/img/09-cliente-painel.webp) Meus agendamentos | ![Agendar](docs/img/10-cliente-agendamento.webp) Agendar horário |
| ![Loja](docs/img/11-cliente-produtos.webp) Loja de produtos | ![Celular](docs/img/12-celular-inicio.webp) No celular |

## Tecnologias

Next.js 15 (App Router) · React · TypeScript · Tailwind CSS · shadcn/ui (Radix) · Framer Motion · React Hook Form + Zod · Recharts · date-fns · Firebase e Google Genkit (preparados)

## Como rodar

```bash
npm install
npm run dev        # http://localhost:9002
npm run typecheck  # checagem de tipos
npm run build && npm run start
```

**Login de demonstração**
- Administrador: `admin@barberflow.demo` / `demo123`
- Cliente: qualquer e-mail e senha com 6 ou mais caracteres

## Estrutura

```
src/app/(auth)     login, cadastro e recuperação de senha
src/app/(app)      área do cliente e painel administrativo (/admin)
src/components     componentes (agendamento, pagamento, produtos, admin, ui)
src/lib            dados de exemplo, utilitários e configuração do Firebase
src/ai/flows       fluxo Genkit de notificações no WhatsApp (próxima etapa)
```

## Próximos passos

- Autenticação e banco reais com Firebase Auth e Firestore (com regras de segurança)
- Notificações automáticas no WhatsApp ao confirmar o pagamento
- Pagamento online integrado

---

Desenvolvido por [Ray Sousa](https://raysousa99.github.io/portfolio/).
