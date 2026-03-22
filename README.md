# 🏡 ReservaFácil

Plataforma premium de reserva de chácaras e casas de temporada com gestão integrada ao ERP.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v3**
- **Lucide React / Material Symbols**

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## Deploy na Vercel

```bash
npm install -g vercel
vercel
```

Ou faça o push para o GitHub e importe o projeto na [vercel.com](https://vercel.com).

## Estrutura de Pastas

```
app/
  components/       # Componentes reutilizáveis
    Navbar.tsx
    Footer.tsx
    PropertyCard.tsx
    Calendar.tsx
    BookingPanel.tsx
    Toast.tsx
  data/             # Dados mockados (substituir por API)
    properties.ts
  lib/              # Utilitários
    utils.ts
  types/            # TypeScript types
    index.ts
  page.tsx          # Home - Listagem de imóveis
  layout.tsx        # Layout global
  globals.css       # Estilos globais
  imovel/[id]/      # Detalhe do imóvel + calendário
  confirmacao/      # Tela de sucesso pós-reserva
  minhas-reservas/  # Reservas do hóspede
  proprietario/     # Dashboard do proprietário
```

## Integração com ERP

Para integrar com seu sistema ERP de locação, substitua a chamada simulada no `BookingPanel.tsx`:

```typescript
// Substituir o setTimeout por uma chamada real:
const response = await fetch('/api/reservas', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    propertyId,
    checkIn,
    checkOut,
    guest: form,
    paymentType: form.paymentType,
    entryValue: form.entryValue,
    total,
  }),
});
```

O endpoint `/api/reservas` deve:
1. Criar o contrato no ERP
2. Bloquear as datas no calendário
3. Notificar o proprietário
4. Enviar e-mail de confirmação ao hóspede

## Variáveis de Ambiente

Crie um arquivo `.env.local`:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
ERP_API_URL=https://seu-erp.com/api
ERP_API_KEY=sua-chave-aqui
SMTP_HOST=smtp.gmail.com
SMTP_USER=seu@email.com
SMTP_PASS=sua-senha
```
